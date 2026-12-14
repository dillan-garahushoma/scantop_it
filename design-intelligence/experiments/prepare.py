from pathlib import Path
from PIL import Image, ImageOps, ImageDraw
import hashlib, json, shutil

ROOT=Path(__file__).resolve().parents[2]
DI=ROOT/'design-intelligence'
OLD=ROOT.parent/'old-site-assets'
OUT=DI/'experiments'/'assets'
OUT.mkdir(parents=True,exist_ok=True)
for d in ['art-direction','typography/specimens','visual-references/technology-retail','visual-references/enterprise-engineering','visual-references/product-catalogues','visual-references/forms-and-support','visual-references/editorial-layouts','component-library','motion-library','asset-intelligence/image-prompts','page-concepts','validation/baseline','validation/captures','licensing']:
    (DI/d).mkdir(parents=True,exist_ok=True)
meta=json.loads((OLD/'manifest.json').read_text(encoding='utf-8-sig'))
byname={Path(m['file']).name:m for m in meta}
records=[]; hashes={}; thumbs=[]; signatures=[]
for p in sorted(OLD.rglob('*')):
    if not p.is_file(): continue
    b=p.read_bytes(); digest=hashlib.sha256(b).hexdigest(); rel=p.relative_to(OLD).as_posix()
    r=dict(path=rel,type=p.suffix.lower(),bytes=len(b),sha256=digest,source=byname.get(p.name,{}).get('source'),provenance='Client-supplied legacy export; original rights not independently confirmed',reuseStatus='Research only; owner/manufacturer approval required before publication',subject=p.stem.replace('-',' '))
    try:
        with Image.open(p) as im:
            r.update(width=im.width,height=im.height,format=im.format,transparency=('A' in im.getbands() and im.getextrema()[-1][0]<255) or 'transparency' in im.info)
            gray=ImageOps.grayscale(im).resize((8,8)); avg=sum(gray.getdata())/64; sig=sum((v>avg)<<i for i,v in enumerate(gray.getdata())); signatures.append((rel,sig))
            tile=Image.new('RGB',(220,180),'#f0f0ef'); pic=im.convert('RGBA'); pic.thumbnail((200,140)); tile.paste(pic,((220-pic.width)//2,4),pic)
            ImageDraw.Draw(tile).text((8,148),p.name[:31],fill='#23272c'); thumbs.append(tile)
    except Exception: r.update(width=None,height=None,transparency=None)
    hashes.setdefault(digest,[]).append(rel); records.append(r)
(DI/'asset-intelligence/legacy-asset-manifest.json').write_text(json.dumps(records,indent=2),encoding='utf-8')
duplicates=[v for v in hashes.values() if len(v)>1]
near=[{'a':a,'b':b,'distance':(s^t).bit_count(),'status':'Visual review required; coarse 8x8 average hash can produce false positives'} for i,(a,s) in enumerate(signatures) for b,t in signatures[i+1:] if (s^t).bit_count()<=3 and a!=b]
(DI/'asset-intelligence/duplicates.json').write_text(json.dumps({'exact':duplicates,'nearCandidates':near},indent=2),encoding='utf-8')
sheet=Image.new('RGB',(220*6,180*((len(thumbs)+5)//6)),'white')
for i,t in enumerate(thumbs): sheet.paste(t,((i%6)*220,(i//6)*180))
sheet.save(DI/'asset-intelligence/legacy-contact-sheet.jpg',quality=88)
# Isolated copies of client assets; no changes to public/.
copies={'logo.png':'brand/scantop-logo.png','hero-a.webp':'hero/hero-hardware-alt.webp','hero-existing.png':'hero/hero-main.png','office.webp':'experiences/office-cutaway-1672.webp','office-small.webp':'experiences/office-cutaway-960.webp','network.png':'services/network.png','support.png':'services/support.png','repair.png':'services/repair.png'}
for name,rel in copies.items(): shutil.copy2(ROOT/'public/assets'/rel,OUT/name)
shutil.copy2(ROOT/'public/assets/fonts/manrope-latin-variable.woff2',OUT/'manrope.woff2')
shutil.copy2(ROOT/'public/assets/fonts/Manrope-OFL.txt',DI/'licensing/Manrope-OFL.txt')
for p in (OLD/'products').iterdir():
    if p.suffix.lower() in ['.jpg','.jpeg','.png','.webp']:
        with Image.open(p) as im:
            im=ImageOps.exif_transpose(im).convert('RGB'); im.thumbnail((1000,1000)); im.save(OUT/(p.stem+'.webp'),quality=88,method=6)
for name in ['20200309_102655.jpg','rk.jpg','Network.jpg','20221012_155127.jpg','IMG_20250224_123307.jpg']:
    p=OLD/'site'/name
    if p.exists():
        with Image.open(p) as im:
            im=ImageOps.exif_transpose(im).convert('RGB'); im.thumbnail((1400,1400)); im.save(OUT/(p.stem+'.webp'),quality=84)
print(json.dumps({'files':len(records),'images':len(thumbs),'duplicates':duplicates,'nearCandidates':len(near),'output':str(OUT)}))
