from pathlib import Path
import urllib.request,re,json,time
from concurrent.futures import ThreadPoolExecutor
OUT=Path(__file__).resolve().parent/'assets'
families=['Instrument Sans','Public Sans','Bricolage Grotesque','IBM Plex Sans','Schibsted Grotesk']
ua='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
def fetch(family):
    slug=family.lower().replace(' ','-'); result={'family':family,'date':'2026-12-12','source':'https://fonts.google.com/specimen/'+family.replace(' ','+')}
    try:
        url='https://fonts.googleapis.com/css2?family='+family.replace(' ','+')+':wght@400..700&display=swap'
        css=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':ua}),timeout=15).read().decode()
        blocks=re.findall(r'/\* latin \*/(.*?)(?=/\*|$)',css,re.S)
        if not blocks: raise ValueError('Latin CSS block missing')
        urls=list(dict.fromkeys(re.findall(r'url\((https:[^)]+)\)',blocks[-1])))
        data=urllib.request.urlopen(urls[0],timeout=15).read();(OUT/(slug+'.woff2')).write_bytes(data)
        lic='https://raw.githubusercontent.com/google/fonts/main/ofl/'+family.lower().replace(' ','')+'/OFL.txt'
        notice=urllib.request.urlopen(lic,timeout=15).read(); (OUT.parent.parent/'licensing'/(slug+'-OFL.txt')).write_bytes(notice)
        result.update(status='Downloaded with OFL notice',bytes=len(data),fontUrl=urls[0],css=blocks[-1],license=lic)
        try:
            from fontTools.ttLib import TTFont
            f=TTFont(OUT/(slug+'.woff2')); result['axes']=[{'tag':a.axisTag,'min':a.minValue,'default':a.defaultValue,'max':a.maxValue} for a in f['fvar'].axes] if 'fvar' in f else []
            result['glyphs']=len(f.getBestCmap());result['sampleCovered']=all(ord(c) in f.getBestCmap() for c in 'VA27EHF ThinkSystem ST50 V2 0123456789@+%')
        except Exception as e: result['metadataIssue']=str(e)
    except Exception as e:result.update(status='Blocked',error=str(e))
    return result
with ThreadPoolExecutor(max_workers=5) as ex:results=list(ex.map(fetch,families))
(OUT.parent.parent/'typography/download-evidence.json').write_text(json.dumps(results,indent=2),encoding='utf-8')
print(json.dumps(results,indent=2))
