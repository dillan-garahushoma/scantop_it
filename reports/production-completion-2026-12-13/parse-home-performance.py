from pathlib import Path
import json
p=Path('reports/production-completion-2026-12-13/validation/performance-home.txt');data=json.loads(p.read_text(encoding='utf-8-sig').split('### Result\n')[1].split('\n###')[0]);p.with_suffix('.json').write_text(json.dumps(data,indent=2),encoding='utf-8')
for row in data['rows']:
 print(row['width'],row['lcp'],row['lcpElement']);print(json.dumps([r for r in row['requests'] if 'hero' in r['name'] or r['name'].endswith('.js')][:8],indent=2))
