from pathlib import Path
import json,hashlib
from collections import Counter
from fontTools.ttLib import TTFont
from fontTools.ttLib import woff2
from types import SimpleNamespace
import subprocess
# Reuse Node's built-in Brotli decoder; no package installation is needed.
if not woff2.haveBrotli:
 woff2.brotli=SimpleNamespace(decompress=lambda payload:subprocess.check_output(['node','-e',"let chunks=[];process.stdin.on('data',c=>chunks.push(c));process.stdin.on('end',()=>process.stdout.write(require('node:zlib').brotliDecompressSync(Buffer.concat(chunks))));"],input=payload))
 woff2.haveBrotli=True
r=Path('.');report=r/'reports/production-completion-2026-12-13';dataText=(r/'src/data/catalogue-data.js').read_text(encoding='utf-8');data=json.loads(dataText.split('export const catalogueData = ')[1].rstrip().rstrip(';'))
summary={'totalRecords':len(data),'categories':dict(Counter(p['category'] for p in data)),'recordsWithPhoto':sum(bool(p['images']) for p in data),'recordsWithoutVerifiedPhoto':[p['id'] for p in data if not p['images']],'recordsWithModelIdentifier':sum(bool(p['model']) for p in data),'recordsNeedingCommercialConfirmation':len(data),'issues':[{'id':p['id'],'name':p['name'],'issues':p['provenance']['issues'],'verification':p['provenance']['verification']} for p in data if p['provenance']['issues']]}
(report/'catalogue-inventory.json').write_text(json.dumps(summary,indent=2),encoding='utf-8')
assets=[]
for name in ['architecture-1536.webp','architecture-768.webp']:
 p=r/'public/assets/editorial'/name;assets.append({'file':str(p).replace('\\','/'),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'origin':'design-intelligence/experiments/assets/'+name,'kind':'Generated illustrative infrastructure study; not Scantop premises or an exact SKU','prompt':'design-intelligence/asset-intelligence/image-prompts/architecture.txt'})
fonts=[]
for name in ['schibsted-grotesk','public-sans']:
 p=r/f'public/assets/fonts/{name}.woff2';f=TTFont(p);fonts.append({'file':str(p).replace('\\','/'),'axes':[{'tag':a.axisTag,'min':a.minValue,'max':a.maxValue,'default':a.defaultValue} for a in f['fvar'].axes],'license':f'public/assets/fonts/{name}-OFL.txt','sha256':hashlib.sha256(p.read_bytes()).hexdigest()})
(report/'editorial-and-font-manifest.json').write_text(json.dumps({'editorial':assets,'fonts':fonts,'clientCampaign':['public/assets/hero/hero-hardware-alt.webp','public/assets/hero/hero-main.png'],'productDerivatives':'catalogue-asset-manifest.json','legacyOriginals':'../../design-intelligence/asset-intelligence/legacy-asset-manifest.json','deferredWorkplace':'No new workplace art integrated; original production assets unchanged.'},indent=2),encoding='utf-8')
print(json.dumps({k:summary[k] for k in ['totalRecords','categories','recordsWithPhoto','recordsWithoutVerifiedPhoto','recordsWithModelIdentifier']},indent=2));print(json.dumps(fonts,indent=2))
