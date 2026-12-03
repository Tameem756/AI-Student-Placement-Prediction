
# PlacePredict.ai
## Student Placement and Package Prediction System

An end-to-end supervised machine learning application
that combines classification and regression to assess
student placement readiness and estimate placement packages.

## Machine Learning Algorithms

### Classification
- Logistic Regression
- Decision Tree
- K-Nearest Neighbours
- Support Vector Machine
- Random Forest
- AdaBoost
- Gradient Boosting
- Soft Voting Classifier

### Regression
- Linear Regression
- Random Forest Regressor
- Gradient Boosting Regressor

## Final Model Performance

### Classification - Gradient Boosting

| Metric | Result |
|---|---|
| Accuracy | 77.14% |
| Precision | 79.96% |
| Recall | 83.54% |
| F1 Score | 81.71% |
| ROC-AUC | 0.8422 |

### Regression - Linear Regression

| Metric | Result |
|---|---|
| MAE | 0.2315 |
| MSE | 0.0842 |
| RMSE | 0.2901 |
| R2 Score | 0.7731 |

## Machine Learning Workflow

- Data collection and understanding
- Data cleaning and exploratory data analysis
- Baseline models
- Feature engineering and selection
- Data preprocessing
- Model training and evaluation
- Five-fold cross-validation
- Hyperparameter tuning using GridSearchCV
- Ensemble learning
- Model explainability
- Confusion matrices and ROC curves
- Regression residual analysis
- Final model selection
- Joblib model persistence

## Technology Stack

- Python
- Pandas and NumPy
- Scikit-learn 1.8.0
- Matplotlib
- Jupyter Notebook
- Joblib
- Flask
- React and Vite
- GitHub
- Render

## Project Structure

PlacePredict/
- dataset/
- notebooks/final_ml_project.ipynb
- models/model_pipeline.joblib
- models/regression_pipeline.joblib
- models/metadata.json
- models/regression_metadata.json
- backend/app.py
- backend/test_api.py
- frontend/
- results/
- docs/

## Dataset Sources

Classification:
https://huggingface.co/datasets/Krooz/Campus_Recruitment_CSV

Original records: 10,000
Usable records after cleaning: 8,714

Regression:
https://github.com/campusx-official/100-days-of-machine-learning

Records: 200
Input: CGPA
Target: Placement package

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /health | Backend health check |
| GET | /schema | Classification model information |
| GET | /regression-schema | Regression model information |
| POST | /predict | Placement classification |
| POST | /predict-salary | Package regression |

## Run Locally

Install backend dependencies:

    pip install -r backend/requirements.txt

Start backend:

    python backend/app.py

Start frontend in a separate PowerShell terminal:

    cd frontend
    npm install
    $env:VITE_API_URL="http://127.0.0.1:5000"
    npm run dev

## Notebook Execution

    python -m ipykernel install --user --name placepredict
    python -m nbconvert --to notebook --execute --inplace --ExecutePreprocessor.kernel_name=placepredict --ExecutePreprocessor.timeout=1800 notebooks/final_ml_project.ipynb

The notebook generates both trained Joblib pipelines.

## Automated Testing

    pip install pytest
    python -m pytest backend -v

Verified result: 12 tests passed.

## Live Application

https://ai-student-placement-prediction-hvk8.onrender.com

Backend:
https://placepredict-api.onrender.com/health

## Limitations

- Dataset institutional provenance is unverified.
- Regression uses only CGPA as an input feature.
- Package units have not been independently verified.
- Predictions are educational estimates, not guaranteed
  placement outcomes or salary forecasts.
- External validation is required before real-world use.

## Conclusion

PlacePredict.ai demonstrates a complete supervised machine
learning workflow integrating classification and regression,
model evaluation, hyperparameter tuning, model persistence,
backend APIs and an interactive frontend.
