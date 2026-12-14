from pathlib import Path
from PIL import Image,ImageDraw
import json
D=Path(__file__).resolve().parent.parent
P=Path('C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9')
r=json.loads((D/'source-registry.json').read_text(encoding='utf-8'))
ids=[x['id'] for x in r['references'] if x['status']=='Inspected live' and x['scantopApplication']]
sheet=Image.new('RGB',(480*3,330*((len(ids)+2)//3)),'#e9edef');draw=ImageDraw.Draw(sheet)
for i,id in enumerate(ids):
 p=P/f'scantop-{id}-1440.jpg'
 if not p.exists():continue
 with Image.open(p) as im:im.thumbnail((470,294));sheet.paste(im,((i%3)*480,(i//3)*330+28))
 draw.text(((i%3)*480+8,(i//3)*330+8),id,fill='#23272c')
sheet.save(P/'scantop-curated-reference-review.jpg',quality=90)
print('Private successful-reference review sheet created; no third-party captures copied into checkout.')
