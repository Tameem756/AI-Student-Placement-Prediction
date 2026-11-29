# PlacePredict.ai — degree-level placement prediction

CSE305 CA4 educational prototype. Eight inputs: CGPA, internships, projects, workshops/certifications, aptitude, soft skills, extracurricular activities and placement training. SSC/HSC marks are excluded. Dataset: https://huggingface.co/datasets/Krooz/Campus_Recruitment_CSV — source institution and real-world provenance unverified.

## Results
10,000 supplied records; 8,714 after conservative reduced-profile filtering (6,157 train / 1,135 validation / 1,422 test). Gradient Boosting selected by validation F1 (0.8419); held-out accuracy 77.14%, F1 81.71%, ROC-AUC 0.8422. Positive class: NotPlaced. Both derived features retained. The pipeline accepts eight raw fields.

## Install and run (Windows PowerShell)
Open the `PlacePredict` folder itself in VS Code. Create a Python 3.12 or 3.13 virtual environment, activate, and install pinned dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -c "import sklearn; print(sklearn.__version__)"
```

Expected version: 1.8.0. Select this environment as notebook kernel if running the notebook; do not re-export with a different sklearn version. Notebook has all 33 sections and was executed; model already included. Running all is optional. Stop any old local servers first.

```powershell
python backend/app.py
```

In another terminal from PlacePredict:

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Vite proxies local API requests. Test `/health`, `/schema` and form predictions. Run `python backend/test_api.py` from root after installing dependencies. The model reload was verified; browser/API runtime was not available in the artifact-build environment.

## Deployment
Copy this folder's contents over your existing PlacePredict repo (preserve `.git`, do not copy node_modules or environments). Old MBA notebook/data can be archived outside repo; never run old notebook against the new artifact. Replace old report. Commit and push both backend and frontend changes together. Render backend root empty, build `pip install -r backend/requirements.txt`, start `gunicorn --chdir backend app:app --bind 0.0.0.0:$PORT --workers 1 --timeout 120`, health check `/health`. Python 3.12.12 as before. Keep scikit-learn 1.8.0. Frontend Static Site root `frontend`, build `npm install && npm run build`, publish `dist`, VITE_API_URL `https://placepredict-api.onrender.com` (no trailing slash). Redeploy both, then test live predictions. These changes have not been pushed or deployed.

## API
GET /health, GET /schema, POST /predict (JSON object matching schema). Missing/invalid inputs return 400. Predictions return placement and risk probabilities, not calibrated real-world likelihoods. No accounts or database. No hiring decisions. Dataset source is unverified; profile filtering changes evaluation population; external validation needed.
