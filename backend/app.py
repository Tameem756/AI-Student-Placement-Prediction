
import json
import math
import joblib
import pandas as pd

from pathlib import Path
from flask import Flask, request, jsonify, send_from_directory

# ==================================================
# APPLICATION CONFIGURATION
# ==================================================

ROOT = Path(__file__).resolve().parents[1]

app = Flask(__name__)


# ==================================================
# CORS CONFIGURATION
# ==================================================

@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


# ==================================================
# LOAD CLASSIFICATION MODEL
# ==================================================

model = joblib.load(
    ROOT / "models" / "model_pipeline.joblib"
)

with open(
    ROOT / "models" / "metadata.json",
    encoding="utf-8"
) as f:
    meta = json.load(f)


# ==================================================
# LOAD REGRESSION MODEL
# ==================================================

regression_model = joblib.load(
    ROOT / "models" / "regression_pipeline.joblib"
)

with open(
    ROOT / "models" / "regression_metadata.json",
    encoding="utf-8"
) as f:
    regression_meta = json.load(f)


# ==================================================
# HEALTH CHECK API
# ==================================================

@app.get("/health")
def health():
    return jsonify(
        status="ok",
        model=meta["model"],
        regression_model=regression_meta["model"]
    )


# ==================================================
# CLASSIFICATION MODEL INFORMATION
# ==================================================

@app.get("/schema")
def schema():

    keys = [
        "model",
        "features",
        "numeric",
        "categories",
        "test_metrics",
        "sample",
        "limits",
        "records",
        "raw_records",
        "sklearn_version"
    ]

    return jsonify({k: meta[k] for k in keys})


# ==================================================
# REGRESSION MODEL INFORMATION
# ==================================================

@app.get("/regression-schema")
def regression_schema():
    return jsonify(regression_meta)


# ==================================================
# CLASSIFICATION API
# STUDENT PLACEMENT PREDICTION
# ==================================================

@app.post("/predict")
def predict():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify(
            error="Expected JSON object"
        ), 400

    row = {}

    # Validate input features
    for k in meta["features"]:

        v = data.get(k)

        # Numerical feature validation
        if k in meta["numeric"]:

            try:

                if isinstance(v, bool):
                    raise ValueError()

                v = float(v)

                lo, hi, step = meta["limits"][k]

                if not math.isfinite(v):
                    raise ValueError()

                if not lo <= v <= hi:
                    raise ValueError()

                if step == 1 and not v.is_integer():
                    raise ValueError()

            except (TypeError, ValueError):

                return jsonify(
                    error=f"{k} must be between "
                          f"{meta['limits'][k][0]} and "
                          f"{meta['limits'][k][1]} "
                          "and use the required step"
                ), 400

        # Categorical feature validation
        elif (
            not isinstance(v, str)
            or v not in meta["categories"][k]
        ):

            return jsonify(
                error=f"Invalid or missing {k}"
            ), 400

        row[k] = v

    try:

        # Convert input into DataFrame
        X = pd.DataFrame(
            [row],
            columns=meta["features"]
        )

        # Generate classification prediction
        pred = int(model.predict(X)[0])

        # Class 1 represents NotPlaced
        risk = float(model.predict_proba(X)[0, 1])

        return jsonify(
            prediction="Not Placed" if pred else "Placed",
            placement_probability=1 - risk,
            risk_probability=risk,
            model=meta["model"]
        )

    except Exception:

        app.logger.exception(
            "Classification prediction failed"
        )

        return jsonify(
            error="Classification prediction failed"
        ), 500


# ==================================================
# REGRESSION API
# STUDENT PLACEMENT PACKAGE PREDICTION
# ==================================================

@app.post("/predict-salary")
def predict_salary():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify(
            error="Expected JSON object"
        ), 400

    lo, hi = regression_meta["training_cgpa_range"]

    # Validate CGPA
    try:

        if isinstance(data.get("cgpa"), bool):
            raise ValueError()

        cgpa = float(data.get("cgpa"))

        if not math.isfinite(cgpa):
            raise ValueError()

        if not lo <= cgpa <= hi:
            raise ValueError()

    except (TypeError, ValueError):

        return jsonify(
            error=f"CGPA must be between {lo} and {hi}"
        ), 400

    try:

        # Create regression input
        X = pd.DataFrame([
            {"cgpa": cgpa}
        ])

        # Generate regression prediction
        prediction = float(
            regression_model.predict(X)[0]
        )

        # Return prediction and model metrics
        return jsonify(
            cgpa=cgpa,
            predicted_package=round(prediction, 2),
            model=regression_meta["model"],
            metrics=regression_meta["test_metrics"],
            units=regression_meta["units"]
        )

    except Exception:

        app.logger.exception(
            "Regression prediction failed"
        )

        return jsonify(
            error="Regression prediction failed"
        ), 500


# ==================================================
# FRONTEND STATIC FILES
# ==================================================

@app.get("/")
def index():

    return send_from_directory(
        ROOT / "frontend" / "dist",
        "index.html"
    )


@app.get("/assets/<path:name>")
def assets(name):

    return send_from_directory(
        ROOT / "frontend" / "dist" / "assets",
        name
    )


# ==================================================
# START FLASK APPLICATION
# ==================================================

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
