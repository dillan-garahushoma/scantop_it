from pathlib import Path
import json
r=Path('reports/production-completion-2026-12-13/validation')
for name in ['responsive-small','responsive-medium','responsive-large','review-captures','journeys']:
 t=(r/(name+'.txt')).read_text(encoding='utf-8-sig');data=json.loads(t.split('### Result\n')[1].split('\n###')[0]);(r/(name+'.json')).write_text(json.dumps(data,indent=2),encoding='utf-8')
rows=[]
for name in ['responsive-small','responsive-medium','responsive-large']:rows+=json.loads((r/(name+'.json')).read_text())['out']
print(json.dumps({'combinations':len(rows),'overflow':[x for x in rows if x['overflow']],'broken':[x for x in rows if x['broken']],'unlabeled':[x for x in rows if x['unlabeled']]},indent=2))
