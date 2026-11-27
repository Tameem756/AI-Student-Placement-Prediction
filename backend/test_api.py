from app import app, meta

def run():
    c=app.test_client()
    assert c.get('/health').status_code == 200
    assert c.get('/schema').status_code == 200
    response=c.post('/predict',json=meta['sample'])
    assert response.status_code==200,response.get_json()
    result=response.get_json()
    assert result['prediction'] in ['Placed','Not Placed']
    assert abs(result['placement_probability']+result['risk_probability']-1)<1e-8
    assert c.post('/predict',json={}).status_code==400
    assert c.post('/predict',json={**meta['sample'],'ssc_p':101}).status_code==400
    print('API smoke tests passed:',result)
if __name__=='__main__': run()
