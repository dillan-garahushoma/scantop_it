from pathlib import Path
import json
r=Path('reports/production-completion-2026-12-13/validation')
for name in ['performance-final','accessibility','review-fixes']:
 text=(r/(name+'.txt')).read_text(encoding='utf-8-sig');data=json.loads(text.split('### Result\n')[1].split('\n###')[0]);(r/(name+'.json')).write_text(json.dumps(data,indent=2),encoding='utf-8')
 if name=='performance-final':print(json.dumps([{'page':x['id'],'width':x['width'],'LCPms':round(x['lcp']),'CLS':round(x['cls'],4),'eventMaxMs':max(x['events'],default=None)} for x in data['rows']],indent=2))
