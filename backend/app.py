from pathlib import Path
import json, math, joblib, pandas as pd
from flask import Flask, request, jsonify, send_from_directory
ROOT=Path(__file__).resolve().parents[1]
meta=json.loads((ROOT/'models/metadata.json').read_text())
model=joblib.load(ROOT/'models/model_pipeline.joblib')
app=Flask(__name__,static_folder=None)
@app.after_request
def cors(response):
    response.headers['Access-Control-Allow-Origin']='*'
    response.headers['Access-Control-Allow-Headers']='Content-Type'
    response.headers['Access-Control-Allow-Methods']='GET, POST, OPTIONS'
    return response
@app.get('/health')
def health(): return jsonify(status='ok',model=meta['model'])
@app.get('/schema')
def schema(): return jsonify({k:meta[k] for k in ['model','features','numeric','categories','test_metrics','sample','limits','records','raw_records','sklearn_version']})
@app.post('/predict')
def predict():
    data=request.get_json(silent=True)
    if not isinstance(data,dict): return jsonify(error='Expected JSON object'),400
    row={}
    for k in meta['features']:
        v=data.get(k)
        if k in meta['numeric']:
            try:
                if isinstance(v,bool): raise ValueError()
                v=float(v)
                lo,hi,step=meta['limits'][k]
                if not math.isfinite(v) or not lo<=v<=hi or (step==1 and not v.is_integer()): raise ValueError()
            except (TypeError,ValueError): return jsonify(error=f'{k} must be within {meta["limits"][k][0]}–{meta["limits"][k][1]} and use the required step'),400
        elif not isinstance(v,str) or v not in meta['categories'][k]: return jsonify(error=f'Invalid or missing {k}'),400
        row[k]=v
    X=pd.DataFrame([row],columns=meta['features']); pred=int(model.predict(X)[0]); risk=float(model.predict_proba(X)[0,1])
    return jsonify(prediction='Not Placed' if pred else 'Placed',placement_probability=1-risk,risk_probability=risk,model=meta['model'])
@app.get('/')
def index(): return send_from_directory(ROOT/'frontend/dist','index.html')
@app.get('/assets/<path:name>')
def assets(name): return send_from_directory(ROOT/'frontend/dist/assets',name)
if __name__=='__main__': app.run(port=5000)
