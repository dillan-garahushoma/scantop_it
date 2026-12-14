from pathlib import Path
from PIL import Image,ImageDraw,ImageOps
import json,re
D=Path(__file__).resolve().parent.parent
def result(p):
    t=p.read_text(encoding='utf-8-sig');m=re.search(r'### Result\s*\n(.*?)\n### ',t,re.S)
    if not m:return None
    try:return json.loads(m[1].strip())
    except:return None
b=result(D/'validation/baseline-results.txt')
if b:
    (D/'validation/baseline-results.json').write_text(json.dumps(b,indent=2),encoding='utf-8')
    print('Baseline',len(b.get('results',[])),'overflow',[(r['route'],r['width']) for r in b.get('results',[]) if r['overflow']],'broken images',sum(not i['ok'] for r in b.get('results',[]) for i in r['images']))
refs=[]
for p in sorted((D/'validation').glob('research-batch-*.txt')):
    r=result(p)
    if r:refs.extend(r)
(D/'validation/reference-browser-evidence.json').write_text(json.dumps(refs,indent=2),encoding='utf-8')
print('References',[(r['id'],len(r['states']),r['status']) for r in refs])
for group,paths,outfile in [('baseline',list((D/'validation/baseline').glob('*.jpg')),D/'validation/baseline-review-sheet.jpg'),('lab',list((D/'validation/captures').glob('*-viewport.jpg')),D/'validation/lab-review-sheet.jpg')]:
    if not paths:continue
    paths=sorted(paths); sheet=Image.new('RGB',(320*5,230*((len(paths)+4)//5)),'#eceeed');draw=ImageDraw.Draw(sheet)
    for i,p in enumerate(paths):
        with Image.open(p) as im:im=im.crop((0,0,im.width,min(im.height,int(im.width*.7)))) if group=='baseline' else im.copy();im.thumbnail((310,205));sheet.paste(im,((i%5)*320,(i//5)*230+22))
        draw.text(((i%5)*320+5,(i//5)*230+5),p.stem[:42],fill='#23272c')
    sheet.save(outfile,quality=86)
private=Path('C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9')
paths=sorted(private.glob('scantop-*.jpg'))
if paths:
    sheet=Image.new('RGB',(360*4,285*((len(paths)+3)//4)),'#eceeed');draw=ImageDraw.Draw(sheet)
    for i,p in enumerate(paths):
        with Image.open(p) as im:im.thumbnail((350,255));sheet.paste(im,((i%4)*360,(i//4)*285+25))
        draw.text(((i%4)*360+5,(i//4)*285+5),p.stem,fill='#23272c')
    sheet.save(private/'research-review-sheet.jpg',quality=86)
for p in (D/'validation').glob('lab-capture-*.txt'):
    r=result(p)
    if r:(p.with_suffix('.json')).write_text(json.dumps(r,indent=2),encoding='utf-8'); print(p.stem,len(r['results']),'overflow',[(x['id'],x['width']) for x in r['results'] if x['overflow']],'errors',r['errors'])
