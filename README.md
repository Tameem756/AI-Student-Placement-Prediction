# PlacePredict AI — Student Placement Prediction System

CSE305 CA4 | Binary classification | Educational prototype

## Run locally (Windows / VS Code)
1. Extract this ZIP. Open the `PlacePredict` folder in VS Code.
2. Install Python 3.11–3.13 (3.13 was used to train the model) and Node.js 22. Open a terminal at the project root.
3. Run `python -m venv .venv` and `.venv\Scripts\activate` (macOS/Linux: `source .venv/bin/activate`). If PowerShell blocks activation, use Command Prompt or run `.venv\Scripts\python.exe` directly.
4. Run `python -m pip install -r requirements.txt`.
5. Start API: `python backend/app.py`. Keep this terminal running.
6. Open a second terminal. Run `cd frontend`, `npm install`, then `npm run dev`. Open the URL printed by Vite (usually http://localhost:5173).
7. Click Load example, then Predict placement. You may change any inputs. The model runs on the backend, not in the browser.

The trained model is included. To retrain, open `notebooks/final_ml_project.ipynb` in Jupyter, select the installed environment, and Run All. The notebook saves charts, metrics and the full fitted pipeline. Do not run training on every prediction.

## API
- GET `http://localhost:5000/health`: status and model name.
- GET `/schema`: input names, categories and example.
- POST `/predict`: JSON object containing the 11 input features. Example: `models/metadata.json` under `sample`. Returns prediction, placement_probability, risk_probability and model. Invalid inputs return HTTP 400.
- After installing dependencies, run `python backend/test_api.py` for health, sample prediction and input rejection tests.

## Deployment (not yet performed)
Push this folder to a GitHub repository. On Render, create a Python web service from that repo using build command `pip install -r backend/requirements.txt`, start command `gunicorn --chdir backend app:app`, and health path `/health`. Use a compatible Python version (3.13 recommended). On Vercel, import the repository and set root directory to `frontend`, framework Vite, build command `npm run build`, output `dist`, and environment variable `VITE_API_URL` to the actual Render backend HTTPS URL (no trailing slash). Redeploy after setting it. Verify /health, load an example and predict from the deployed frontend. Record both actual URLs in the report after verification. Alternative local single-origin mode: build the frontend with `npm run build` and visit Flask at port 5000. CORS is permissive for the demo; restrict it to trusted frontend origins for production.

## Results and limitations
Validation F1 selected AdaBoost (0.80); held-out accuracy 86.05%, risk-class precision 81.82%, recall 69.23%, F1 0.75, ROC-AUC 0.9154, average precision 0.8691. Test set: 43 students. Tuned logistic regression performed better on this particular test set; the validation-selected winner is retained to prevent test-set selection. Probabilities are uncalibrated estimates, not guarantees. Historical MBA cohort, small sample, no external validation; excluding gender does not eliminate bias. Never use for hiring exclusion. No LLM, database or API key needed.

## Verification status
Notebook executed successfully and joblib reload probabilities matched. Flask and React dependencies could not be installed in the offline build environment, so API runtime tests, frontend build/browser tests and live deployment remain to be performed locally. The report is a draft: enter your name, registration number, faculty details and actual deployment evidence before submission. Faculty approval is required by the assignment.

## Files
- `dataset/`: original supplied CSV
- `notebooks/`: 33-section executed notebook
- `models/`: fitted pipeline and schema/metrics
- `backend/`: Flask app, dependencies and smoke tests
- `frontend/`: React/Vite application source
- `results/`: plots, validation metrics, disagreement and errors
- `architecture.png`: system flow
- `docs/`: original assignment and report PDF
- `render.yaml`: optional Render configuration
