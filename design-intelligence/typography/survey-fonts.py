from pathlib import Path
import urllib.request,json,re
from concurrent.futures import ThreadPoolExecutor
D=Path(__file__).resolve().parent
google=['Manrope','Instrument Sans','IBM Plex Sans','Space Grotesk','Bricolage Grotesque','Public Sans','Schibsted Grotesk','Archivo','Barlow','Work Sans','Source Sans 3','Atkinson Hyperlegible','Plus Jakarta Sans']
commercial=[('Söhne','Klim','https://klim.co.nz/retail-fonts/soehne/'),('Neue Montreal','Pangram Pangram','https://pangrampangram.com/products/neue-montreal'),('ABC Diatype','Dinamo','https://abcdinamo.com/typefaces/diatype'),("Suisse Int’l",'Swiss Typefaces','https://www.swisstypefaces.com/fonts/suisse/')]
fontshare=['Switzer','General Sans','Satoshi','Cabinet Grotesk']
entries=[]
for f in google:entries.append({'family':f,'provider':'Google Fonts / upstream project','source':'https://fonts.google.com/specimen/'+f.replace(' ','+'),'metadataUrl':'https://raw.githubusercontent.com/google/fonts/main/ofl/'+f.lower().replace(' ','')+'/METADATA.pb','licenseUrl':'https://raw.githubusercontent.com/google/fonts/main/ofl/'+f.lower().replace(' ','')+'/OFL.txt','rights':'OFL verification pending','cost':'No font licence purchase under OFL; notice/terms retained','availability':'Candidate survey only'})
for f,foundry,url in commercial:entries.append({'family':f,'provider':foundry,'source':url,'rights':'Commercial; project-specific webfont licence and client ownership required','cost':'No current project quote verified; do not budget from unverified third-party price','availability':'Not acquired; no licensed trial available in this session'})
for f in fontshare:entries.append({'family':f,'provider':'Indian Type Foundry / Fontshare','source':'https://www.fontshare.com/fonts/'+f.lower().replace(' ','-'),'licenseUrl':'https://www.fontshare.com/licenses','rights':'Fontshare free-font EULA must be reviewed for chosen file and client use; not OFL by assumption','cost':'Listed as free collection; exact licence terms govern','availability':'Not acquired in this session'})
def read(e):
    try:
        if 'metadataUrl' in e:
            text=urllib.request.urlopen(e['metadataUrl'],timeout=12).read().decode();notice=urllib.request.urlopen(e['licenseUrl'],timeout=12).read().decode()
            e['rights']='SIL Open Font License 1.1 verified from upstream notice' if 'SIL OPEN FONT LICENSE' in notice.upper() else 'Notice fetched; review required'
            e['metadata']=text;e['licenseEvidence']=notice[:350];e['weights']=sorted(set(re.findall(r'weight:\s*(\d+)',text)));e['axesDeclared']=re.findall(r'tag:\s*"([^"]+)"',text);e['subsets']=re.findall(r'subsets:\s*"([^"]+)"',text);e['glyphCoverage']='Inspect subset metadata; Latin specimens use actual downloaded Latin subset; no Shona/Ndebele coverage certification claimed'
        else:
            req=urllib.request.Request(e['source'],headers={'User-Agent':'Mozilla/5.0'});text=urllib.request.urlopen(req,timeout=12).read().decode(errors='replace');e['pageTitle']=re.search(r'<title[^>]*>(.*?)</title>',text,re.S).group(1);e['pageBytes']=len(text);e['pageFetch']='Reached source HTML; dynamic specimen/cart may be unavailable';e['weights']='Not independently parsed; inspect foundry specimen before licensing';e['glyphCoverage']='Not independently verified; no trial rendered'
    except Exception as err:e['sourceIssue']=str(err)
    e['date']='2026-12-12';return e
with ThreadPoolExecutor(max_workers=6) as ex:entries=list(ex.map(read,entries))
(D/'candidate-registry.json').write_text(json.dumps(entries,indent=2),encoding='utf-8')
print(json.dumps([{'family':e['family'],'rights':e['rights'],'axes':e.get('axesDeclared'),'sourceIssue':e.get('sourceIssue')} for e in entries],indent=2))
