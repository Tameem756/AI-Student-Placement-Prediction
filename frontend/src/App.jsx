
import React, { useEffect, useState } from "react";
import "./style.css";

const API = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000"
).replace(/\/$/, "");

const labels = {
  CGPA: "CGPA",
  Internships: "Internships completed",
  Projects: "Projects completed",
  "Workshops/Certifications": "Workshops / Certifications",
  AptitudeTestScore: "Aptitude test score",
  SoftSkillsRating: "Soft skills rating",
  ExtracurricularActivities: "Extracurricular activities",
  PlacementTraining: "Placement training",
};

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API}${path}`, options);
  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.error || "Request failed");
  }

  return body;
}

export default function App() {
  const [mode, setMode] = useState("classification");

  const [schema, setSchema] = useState(null);
  const [regSchema, setRegSchema] = useState(null);

  const [data, setData] = useState({});
  const [cgpa, setCgpa] = useState("8.5");

  const [result, setResult] = useState(null);
  const [salary, setSalary] = useState(null);

  const [busy, setBusy] = useState(false);
  const [regBusy, setRegBusy] = useState(false);

  const [error, setError] = useState("");
  const [regError, setRegError] = useState("");

  const [online, setOnline] = useState(false);

  useEffect(() => {
    apiRequest("/health")
      .then(() => setOnline(true))
      .catch(() => setOnline(false));

    apiRequest("/schema")
      .then((s) => {
        setSchema(s);
        setData(s.sample);
      })
      .catch((e) => setError(e.message));

    apiRequest("/regression-schema")
      .then(setRegSchema)
      .catch((e) => setRegError(e.message));
  }, []);

  async function submitPlacement(e) {
    e.preventDefault();

    setBusy(true);
    setError("");
    setResult(null);

    try {
      const output = await apiRequest("/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      setResult(output);
      setOnline(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function submitSalary(e) {
    e.preventDefault();

    setRegBusy(true);
    setRegError("");
    setSalary(null);

    try {
      const output = await apiRequest("/predict-salary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cgpa: Number(cgpa),
        }),
      });

      setSalary(output);
      setOnline(true);
    } catch (e) {
      setRegError(e.message);
    } finally {
      setRegBusy(false);
    }
  }

  function percentage(value) {
    return `${(value * 100).toFixed(1)}%`;
  }

  function metric(value) {
    return Number(value).toFixed(4);
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setError("");
    setRegError("");
  }

  return (
    <>
      <header>
        <a className="brand" href="#">
          <span className="brandmark">P</span>
          PlacePredict<span className="brandai">.ai</span>
        </a>

        <nav>
          <a href="#predict">Predictions</a>
          <a href="#model">ML Models</a>
          <a href="#methodology">Methodology</a>
        </nav>

        <span className="status">
          <span
            className={`statusdot ${online ? "online" : ""}`}
          />
          {online ? "Models online" : "Connecting"}
        </span>
      </header>

      <main>
        <div className="hero">
          <div className="intro">
            <p className="eyebrow">
              INTELLIGENT CAREER ANALYTICS
            </p>

            <h1>
              Predict your
              <br />
              <em>career outlook.</em>
            </h1>

            <p>
              Explore placement readiness and estimated package
              outcomes through two supervised machine learning
              pipelines.
            </p>

            <div className="heroactions">
              <a
                href="#predict"
                className="primary"
                onClick={() => changeMode("classification")}
              >
                Predict placement
              </a>

              <a
                href="#predict"
                className="outline"
                onClick={() => changeMode("regression")}
              >
                Estimate package
              </a>
            </div>

            <div className="stats">
              <div>
                <strong>11</strong>
                <small>ML algorithms</small>
              </div>

              <div>
                <strong>2</strong>
                <small>Prediction pipelines</small>
              </div>

              <div>
                <strong>5-fold</strong>
                <small>Cross-validation</small>
              </div>
            </div>
          </div>

          <div className="visual">
            <div className="orb" />
            <div className="orbit" />
            <div className="orbit orbit2" />

            <svg
              className="heroart"
              viewBox="0 0 440 340"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cap" x2="1" y2="1">
                  <stop stopColor="#faf4ff" />
                  <stop offset="1" stopColor="#9d89e4" />
                </linearGradient>

                <linearGradient id="body" x2="1" y2="1">
                  <stop stopColor="#b6a6ef" />
                  <stop offset="1" stopColor="#6451ac" />
                </linearGradient>

                <filter id="shadow">
                  <feDropShadow
                    dx="0"
                    dy="16"
                    stdDeviation="12"
                    floodColor="#5d479b"
                    floodOpacity=".3"
                  />
                </filter>
              </defs>

              <g
                filter="url(#shadow)"
                transform="rotate(-12 220 180)"
              >
                <path
                  d="M110 162 L110 237 Q220 310 330 237 L330 162Z"
                  fill="url(#body)"
                />

                <path
                  d="M28 135 L220 55 L412 135 L220 229Z"
                  fill="url(#cap)"
                  stroke="#e9e3ff"
                  strokeWidth="2"
                />

                <path
                  d="M28 135 L220 229 L412 135 L412 145 L220 239 L28 145Z"
                  fill="#7565bd"
                />

                <path
                  d="M220 139 L368 193 L368 252"
                  fill="none"
                  stroke="#f8c478"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <circle
                  cx="220"
                  cy="139"
                  r="8"
                  fill="#fff0bd"
                />

                <path
                  d="M368 246 L355 286 L381 286Z"
                  fill="#f5bd75"
                />
              </g>
            </svg>

            <span className="float f1">Academic performance</span>
            <span className="float f2">Placement readiness</span>
            <span className="float f3">Package estimation</span>
          </div>
        </div>

        <div className="sectionintro" id="predict">
          <p className="eyebrow">
            01 / PREDICTION WORKSPACE
          </p>

          <h2>Discover your career potential.</h2>

          <p>
            Choose a prediction mode to interact with our trained
            machine learning models.
          </p>
        </div>

        <div className="modeltabs">
          <button
            className={mode === "classification" ? "active" : ""}
            onClick={() => changeMode("classification")}
          >
            Placement Prediction
            <small>Classification</small>
          </button>

          <button
            className={mode === "regression" ? "active" : ""}
            onClick={() => changeMode("regression")}
          >
            Package Prediction
            <small>Regression</small>
          </button>
        </div>

        {mode === "classification" && (
          <>
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}

            {schema ? (
              <div className="layout">
                <section>
                  <p className="eyebrow">CLASSIFICATION INPUT</p>
                  <h2>Student profile</h2>

                  <p>
                    Complete your academic and employability details.
                  </p>

                  <form onSubmit={submitPlacement}>
                    <div className="fields">
                      {schema.features.map((k) => (
                        <label key={k}>
                          {labels[k] || k}

                          {schema.numeric.includes(k) ? (
                            <input
                              required
                              type="number"
                              min={schema.limits[k][0]}
                              max={schema.limits[k][1]}
                              step={schema.limits[k][2]}
                              value={data[k] ?? ""}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  [k]: e.target.value,
                                })
                              }
                            />
                          ) : (
                            <select
                              value={data[k] ?? ""}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  [k]: e.target.value,
                                })
                              }
                            >
                              {schema.categories[k].map((v) => (
                                <option key={v} value={v}>
                                  {v}
                                </option>
                              ))}
                            </select>
                          )}
                        </label>
                      ))}
                    </div>

                    <div className="buttons">
                      <button type="submit" disabled={busy}>
                        {busy
                          ? "Predicting..."
                          : "Predict placement"}
                      </button>

                      <button
                        type="button"
                        className="secondary"
                        onClick={() => {
                          setData(schema.sample);
                          setResult(null);
                          setError("");
                        }}
                      >
                        Load example
                      </button>
                    </div>
                  </form>
                </section>

                <aside>
                  <section aria-live="polite">
                    <p className="eyebrow">
                      CLASSIFICATION RESULT
                    </p>

                    {result ? (
                      <>
                        <span
                          className={`resultbadge ${
                            result.prediction === "Placed"
                              ? "positive"
                              : "negative"
                          }`}
                        >
                          {result.prediction}
                        </span>

                        <h2>
                          {result.prediction === "Placed"
                            ? "Likely to be placed"
                            : "At risk of non-placement"}
                        </h2>

                        <strong className="score">
                          {percentage(
                            result.placement_probability
                          )}
                        </strong>

                        <p>Estimated placement probability</p>

                        <progress
                          max="1"
                          value={result.placement_probability}
                        />

                        <p>
                          Non-placement risk:{" "}
                          {percentage(result.risk_probability)}
                        </p>
                      </>
                    ) : (
                      <div className="empty">
                        <h3>Your prediction appears here</h3>
                        <p>
                          Submit a student profile to generate a
                          placement estimate.
                        </p>
                      </div>
                    )}
                  </section>

                  <section id="model">
                    <p className="eyebrow">
                      CLASSIFICATION MODEL
                    </p>

                    <h2>{schema.model}</h2>

                    <div className="metricgrid">
                      {[
                        ["Accuracy", "accuracy"],
                        ["Precision", "precision"],
                        ["Recall", "recall"],
                        ["F1 Score", "f1"],
                        ["ROC-AUC", "roc_auc"],
                      ].map(([name, key]) => (
                        <div className="metric" key={key}>
                          <small>{name}</small>
                          <strong>
                            {percentage(
                              schema.test_metrics[key]
                            )}
                          </strong>
                        </div>
                      ))}
                    </div>

                    <p className="note">
                      Positive class: NotPlaced. These results are
                      based on held-out test data.
                    </p>
                  </section>
                </aside>
              </div>
            ) : (
              <div className="loading">
                Loading classification model information...
              </div>
            )}
          </>
        )}

        {mode === "regression" && (
          <>
            {regError && (
              <p role="alert" className="error">
                {regError}
              </p>
            )}

            {regSchema ? (
              <div className="layout">
                <section>
                  <p className="eyebrow">REGRESSION INPUT</p>
                  <h2>Placement package estimator</h2>

                  <p>
                    Enter your CGPA to obtain a continuous package
                    estimate from the trained regression model.
                  </p>

                  <form onSubmit={submitSalary}>
                    <div className="cgpadisplay">
                      <span>Academic CGPA</span>
                      <strong>{cgpa || "0"}</strong>
                    </div>

                    <label>
                      Adjust CGPA
                      <input
                        type="range"
                        min={regSchema.training_cgpa_range[0]}
                        max={regSchema.training_cgpa_range[1]}
                        step="0.01"
                        value={cgpa}
                        onChange={(e) => setCgpa(e.target.value)}
                      />
                    </label>

                    <div className="rangeends">
                      <span>
                        {regSchema.training_cgpa_range[0]}
                      </span>
                      <span>
                        {regSchema.training_cgpa_range[1]}
                      </span>
                    </div>

                    <div className="fields">
                      <label>
                        Enter CGPA
                        <input
                          required
                          type="number"
                          min={regSchema.training_cgpa_range[0]}
                          max={regSchema.training_cgpa_range[1]}
                          step="0.01"
                          value={cgpa}
                          onChange={(e) => setCgpa(e.target.value)}
                        />
                      </label>
                    </div>

                    <div className="buttons">
                      <button type="submit" disabled={regBusy}>
                        {regBusy
                          ? "Estimating..."
                          : "Predict package"}
                      </button>

                      <button
                        type="button"
                        className="secondary"
                        onClick={() => {
                          setCgpa("8.5");
                          setSalary(null);
                          setRegError("");
                        }}
                      >
                        Load example
                      </button>
                    </div>
                  </form>

                  <div className="notice">
                    This educational regression model uses CGPA
                    alone. Package units and dataset provenance are
                    unverified. Results are not guaranteed salary
                    forecasts.
                  </div>
                </section>

                <aside>
                  <section aria-live="polite">
                    <p className="eyebrow">REGRESSION RESULT</p>

                    {salary ? (
                      <>
                        <span className="resultbadge positive">
                          Prediction generated
                        </span>

                        <h2>Estimated package</h2>

                        <strong className="score">
                          {salary.predicted_package.toFixed(2)}
                        </strong>

                        <p>{salary.units}</p>
                        <p>Input CGPA: {salary.cgpa}</p>
                        <p>Model: {salary.model}</p>
                      </>
                    ) : (
                      <div className="empty">
                        <h3>Your estimate appears here</h3>
                        <p>
                          Submit your CGPA to generate a regression
                          prediction.
                        </p>
                      </div>
                    )}
                  </section>

                  <section id="model">
                    <p className="eyebrow">REGRESSION MODEL</p>

                    <h2>{regSchema.model}</h2>

                    <div className="metricgrid">
                      {["MAE", "MSE", "RMSE", "R2"].map((key) => (
                        <div className="metric" key={key}>
                          <small>
                            {key === "R2" ? "R² Score" : key}
                          </small>

                          <strong>
                            {metric(regSchema.test_metrics[key])}
                          </strong>
                        </div>
                      ))}
                    </div>

                    <p className="note">
                      R² measures explained target variance, not
                      classification accuracy.
                    </p>
                  </section>
                </aside>
              </div>
            ) : (
              <div className="loading">
                Loading regression model information...
              </div>
            )}
          </>
        )}

        <div className="sectionintro" id="methodology">
          <p className="eyebrow">
            02 / MACHINE LEARNING ARCHITECTURE
          </p>

          <h2>Two tasks. One intelligent platform.</h2>
        </div>

        <div className="methodgrid">
          <section>
            <p className="eyebrow">01 / CLASSIFICATION</p>
            <h2>Placement readiness</h2>

            <p>
              Binary classification using eight individual and
              ensemble machine learning algorithms.
            </p>

            <div className="tags">
              {[
                "Logistic Regression",
                "Decision Tree",
                "KNN",
                "SVM",
                "Random Forest",
                "AdaBoost",
                "Gradient Boosting",
                "Soft Voting",
              ].map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>

            <p>
              Final model:{" "}
              <strong>
                {schema?.model || "Gradient Boosting"}
              </strong>
            </p>
          </section>

          <section>
            <p className="eyebrow">02 / REGRESSION</p>
            <h2>Package estimation</h2>

            <p>
              Continuous target prediction using three supervised
              regression algorithms.
            </p>

            <div className="tags">
              {[
                "Linear Regression",
                "Random Forest Regressor",
                "Gradient Boosting Regressor",
              ].map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>

            <p>
              Final model:{" "}
              <strong>
                {regSchema?.model || "Linear Regression"}
              </strong>
            </p>
          </section>
        </div>

        <div className="workflow">
          {[
            "Dataset",
            "Jupyter Notebook",
            "ML Training",
            "Joblib Pipeline",
            "Flask API",
            "React UI",
          ].map((step, i) => (
            <React.Fragment key={step}>
              {i > 0 && (
                <span className="workflowarrow">→</span>
              )}

              <span className="workflowstep">{step}</span>
            </React.Fragment>
          ))}
        </div>
      </main>

      <footer>
        <strong>PlacePredict.ai</strong>
        <p>
          Supervised Machine Learning | Classification & Regression
        </p>
        Educational prototype. Predictions are estimates, not
        placement or salary guarantees.
      </footer>
    </>
  );
}
