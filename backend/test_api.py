import pytest
import math
from app import app, meta, regression_meta


@pytest.fixture
def client():
    return app.test_client()


# 1. Backend health check
def test_health(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json["status"] == "ok"
    assert response.json["model"] == "Gradient Boosting"
    assert response.json["regression_model"] == "Linear Regression"


# 2. Classification schema
def test_classification_schema(client):
    response = client.get("/schema")
    assert response.status_code == 200
    assert len(response.json["features"]) == 8


# 3. Classification prediction
def test_classification_prediction(client):
    response = client.post("/predict", json=meta["sample"])
    assert response.status_code == 200

    result = response.json

    assert result["prediction"] in ["Placed", "Not Placed"]

    assert 0 <= result["placement_probability"] <= 1
    assert 0 <= result["risk_probability"] <= 1

    assert abs(
        result["placement_probability"]
        + result["risk_probability"] - 1
    ) < 1e-8


# 4. Missing classification inputs
def test_missing_classification_input(client):
    response = client.post("/predict", json={})
    assert response.status_code == 400


# 5. Invalid classification CGPA
def test_invalid_classification_cgpa(client):
    data = {**meta["sample"], "CGPA": 11}
    response = client.post("/predict", json=data)
    assert response.status_code == 400


# 6. Regression schema
def test_regression_schema(client):
    response = client.get("/regression-schema")
    assert response.status_code == 200

    for key in ["MAE", "MSE", "RMSE", "R2"]:
        assert key in response.json["test_metrics"]


# 7. Regression prediction
def test_regression_prediction(client):
    response = client.post(
        "/predict-salary",
        json={"cgpa": 8.5}
    )

    assert response.status_code == 200
    result = response.json

    assert result["model"] == "Linear Regression"
    assert math.isfinite(result["predicted_package"])
    assert result["predicted_package"] > 0
    assert result["predicted_package"] == pytest.approx(
        3.85, abs=0.02
    )


# 8. Missing regression input
def test_missing_regression_input(client):
    response = client.post("/predict-salary", json={})
    assert response.status_code == 400


# 9. Invalid regression CGPA
def test_invalid_regression_cgpa(client):
    response = client.post(
        "/predict-salary",
        json={"cgpa": 11}
    )

    assert response.status_code == 400


# 10. Invalid regression data type
def test_invalid_regression_type(client):
    response = client.post(
        "/predict-salary",
        json={"cgpa": "invalid"}
    )

    assert response.status_code == 400


# 11. Boolean regression input
def test_boolean_regression_input(client):
    response = client.post(
        "/predict-salary",
        json={"cgpa": True}
    )

    assert response.status_code == 400


# 12. Invalid JSON structure
def test_invalid_json(client):
    response = client.post(
        "/predict-salary",
        json=[8.5]
    )

    assert response.status_code == 400