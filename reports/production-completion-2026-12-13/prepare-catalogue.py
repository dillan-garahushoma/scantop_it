from pathlib import Path
from PIL import Image,ImageOps
import json,shutil,hashlib
R=Path(__file__).resolve().parents[2];D=R/'design-intelligence';out=R/'public/assets/products';out.mkdir(parents=True,exist_ok=True)
categories={'Displays':'computers-laptops','Servers':'servers-storage','Storage':'servers-storage','Networking':'networking','Printing':'printing-scanning','Components':'components-upgrades','Power':'power-protection','Software':'software-licensing'}
records=[];manifest=[]
for old in json.loads((D/'asset-intelligence/draft-product-registry.json').read_text(encoding='utf-8')):
 images=[]
 if old['images']:
  original=R.parent/'old-site-assets'/old['legacyImage']
  with Image.open(original) as raw:
   im=ImageOps.exif_transpose(raw).convert('RGB');full=im.copy();full.thumbnail((1000,1000));srcset=[]
   for width in [320,640,1000]:
    copy=im.copy();copy.thumbnail((width,width));dest=out/f'{old["slug"]}-{width}.webp';copy.save(dest,quality=88,method=6)
    if not any(part.endswith(f' {copy.width}w') for part in srcset):srcset.append(f'/assets/products/{dest.name} {copy.width}w')
    manifest.append({'file':str(dest.relative_to(R)).replace('\\','/'),'source':old['legacyImage'],'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'width':copy.width,'height':copy.height,'rights':'Client-supplied historical image; publication rights require owner approval'})
   images=[{'src':f'/assets/products/{old["slug"]}-1000.webp','srcSet':', '.join(srcset),'width':full.width,'height':full.height,'alt':old['title']+' — historical catalogue photograph'}]
 records.append({'id':old['id'],'slug':old['slug'],'category':categories[old['category']],'subcategory':old['subcategory'],'manufacturer':old['brand'].replace(' (image only)',''),'model':old['model'],'name':old['title'],'description':old['shortDescription'],'specifications':old['specifications'],'images':images,'provenance':{'sourceUrl':old['sourceUrl'],'evidence':old['evidence'],'verification':old['verificationStatus'],'issues':old['issues'],**({'manufacturerSource':old['manufacturerSource']} if old.get('manufacturerSource') else {})},'availability':'confirm-on-enquiry','historical':True})
(R/'src/data').mkdir(exist_ok=True)
(R/'src/data/catalogue-data.js').write_text('/** @type {import("../lib/catalogue-model.js").Product[]} */\nexport const catalogueData = '+json.dumps(records,indent=2,ensure_ascii=False)+';\n',encoding='utf-8')
(R/'reports/production-completion-2026-12-13/catalogue-asset-manifest.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
for f in ['schibsted-grotesk','public-sans']:
 shutil.copy2(D/f'experiments/assets/{f}.woff2',R/f'public/assets/fonts/{f}.woff2');shutil.copy2(D/f'licensing/{f}-OFL.txt',R/f'public/assets/fonts/{f}-OFL.txt')
print(f'{len(records)} validated-shape historical records; {len(manifest)} derived product images. Originals preserved.')
