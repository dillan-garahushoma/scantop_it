from pathlib import Path
import json
p=Path('reports/production-completion-2026-12-13/validation/performance.txt');data=json.loads(p.read_text(encoding='utf-8-sig').split('### Result\n')[1].split('\n###')[0]);p.with_suffix('.json').write_text(json.dumps(data,indent=2),encoding='utf-8');print(json.dumps([{'page':x['id'],'width':x['width'],'lcpMs':round(x['lcp']),'cls':round(x['cls'],4),'maxObservedEventMs':max(x['events'],default=None),'transferKB':round(x['resources']/1024)} for x in data['rows']],indent=2))
