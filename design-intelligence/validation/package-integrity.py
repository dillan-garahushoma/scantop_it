from pathlib import Path
import json,hashlib,re,subprocess,urllib.parse
R=Path(__file__).resolve().parents[2];D=R/'design-intelligence';V=D/'validation'
changed=[];checked=0
for row in json.loads((V/'production-start-hashes.json').read_text(encoding='utf-8-sig')):
 p=R/row['path'];checked+=1
 if not p.exists() or hashlib.sha256(p.read_bytes()).hexdigest().upper()!=row['sha256']:changed.append(row['path'])
for row in json.loads((V/'root-start-hashes.json').read_text(encoding='utf-8-sig')):
 p=Path(row['Path']);checked+=1
 if not p.exists() or hashlib.sha256(p.read_bytes()).hexdigest().upper()!=row['Hash']:changed.append(str(p))
legacy=[]
for row in json.loads((D/'asset-intelligence/legacy-asset-manifest.json').read_text(encoding='utf-8')):
 p=R.parent/'old-site-assets'/row['path']
 if hashlib.sha256(p.read_bytes()).hexdigest()!=row['sha256']:legacy.append(row['path'])
status=subprocess.run(['git','status','--porcelain=v1'],cwd=R,capture_output=True,text=True,check=True).stdout.splitlines();outside=[s for s in status if not s[3:].replace('\\','/').startswith('design-intelligence/')];start=(V/'starting-git-status.txt').read_text(encoding='utf-8-sig').splitlines()
report=json.loads((V/'protection-report.json').read_text());report.update(productionAndRootFilesHashed=checked,changedProductionFiles=changed,changedLegacyOriginals=legacy,finalOutsideLabGitStatus=outside,outsideLabStatusPreserved=outside==start,productionUnchangedFromStartingWorkingTree=not changed and not legacy and outside==start)
(V/'protection-report.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
# Relative Markdown artifact links; HTTP, fragments and bare code/source examples are intentionally excluded.
missing=[]
for p in D.rglob('*.md'):
 for raw in re.findall(r'\]\(([^)]+)\)',p.read_text(encoding='utf-8')):
  if raw.startswith(('http:','https:','#','mailto:','tel:')):continue
  target=urllib.parse.unquote(raw.split('?')[0].split('#')[0]).strip('<>')
  if target and not (p.parent/target).exists() and (p.parent/target).resolve()!=(D/'file-manifest.json').resolve():missing.append({'file':str(p.relative_to(D)),'target':target})
files=sorted(p for p in D.rglob('*') if p.is_file() and p.name!='file-manifest.json')
rel=[p.relative_to(R).as_posix() for p in files];proc=subprocess.run(['git','check-ignore','--stdin'],input='\n'.join(rel)+'\n',cwd=R,capture_output=True,text=True);ignored=set(proc.stdout.splitlines())
manifest=[{'path':p.relative_to(D).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'ignoredPrivate':p.relative_to(R).as_posix() in ignored} for p in files]
(D/'file-manifest.json').write_text(json.dumps({'scope':'Only design-intelligence/ files created/changed. Manifest excludes itself to avoid recursive hashing. Existing outside-lab deletion preserved.','files':manifest},indent=2),encoding='utf-8')
result={'productionProtected':report['productionUnchangedFromStartingWorkingTree'],'protectedFiles':checked,'legacyOriginalsProtected':70-len(legacy),'outsideStatus':outside,'relativeLinkFailures':missing,'packageFiles':len(files)+1,'ignoredPrivateFiles':len(ignored),'gitWhitespaceCheck':subprocess.run(['git','diff','--check'],cwd=R,capture_output=True,text=True).returncode}
(V/'integrity-results.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
# Hash after the integrity result is written, so the manifest records the final evidence bytes.
manifest=[{'path':p.relative_to(D).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'ignoredPrivate':p.relative_to(R).as_posix() in ignored} for p in files]
(D/'file-manifest.json').write_text(json.dumps({'scope':'Only design-intelligence/ files created/changed. Manifest excludes itself to avoid recursive hashing. Existing outside-lab deletion preserved.','files':manifest},indent=2),encoding='utf-8')
print(json.dumps(result,indent=2))
if not result['productionProtected'] or missing or result['gitWhitespaceCheck']:raise SystemExit(1)
