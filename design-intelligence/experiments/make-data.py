from pathlib import Path
from PIL import Image
import json,shutil
R=Path(__file__).resolve().parents[2];D=R/'design-intelligence';O=R.parent/'old-site-assets'
rows=[
('asus-va27ehf','Displays','ASUS','VA27EHF','VA27EHF Eye Care Monitor','71G4oiAPpxL',{'Screen':'27 inch','Panel':'IPS','Resolution':'1920 × 1080','Refresh rate':'100 Hz','Input':'HDMI'},'Manufacturer cross-check of core display attributes; legacy image mapping',''),
('samsung-27-fhd','Displays','Samsung',None,'27 inch Full HD Monitor','LD0006028466_0006028636',{'Screen':'27 inch','Resolution':'Full HD 1080p','Refresh rate':'75 Hz','Inputs':'HDMI, VGA'},'Historical listing only','Exact Samsung model is missing; do not infer from photograph.'),
('dell-p2417h','Displays','Dell','P2417H','P2417H 24 inch Monitor',None,{'Screen':'24 inch'},'Historical listing only','No mapped original image in export.'),
('lenovo-st50-v2','Servers','Lenovo','ThinkSystem ST50 V2','ThinkSystem ST50 V2','Lenovo-ThinkSystem-ST50-v2',{'Processor':'Xeon E-2324G · 4 core · 3.1 GHz','Memory':'16 GB DDR4 3200 MHz ECC','Storage':'2 × 960 GB Enterprise SSD','Network':'GbE LAN'},'Historical configuration; processor family cross-checked with Lenovo Press','Exact machine type/configuration unconfirmed; withdrawn platform per Lenovo Press; legacy configuration retained.'),
('lenovo-st250-v2','Servers','Lenovo','ThinkSystem ST250 V2','ThinkSystem ST250 V2','LN16617380',{'Processor':'Xeon E-2378 · 8 core · 2.6 GHz','Memory':'32 GB DDR4 3200 MHz ECC','RAID':'5350-8i','Network':'Dual GbE LAN'},'Historical configuration only','Exact machine type and drive configuration missing.'),
('ubiquiti-u7-pro','Networking','Ubiquiti','U7-Pro','UniFi U7-Pro Access Point','uap-ac-pro-',{'Wi-Fi':'Wi-Fi 7 · tri-band','Uplink':'1 × 2.5 Gbps Ethernet','Band':'6 GHz support'},'Conflicting legacy image mapping','Filename suggests UAP-AC-PRO; image quarantined from exact-model presentation.'),
('cudy-wr3000','Networking','Cudy','WR3000','WR3000 Wi-Fi 6 Router','CD-WR3000_b-600x600-1',{'Wireless':'AX3000 · Wi-Fi 6','Ethernet':'4 × Gigabit ports'},'Historical listing only','Hardware revision not recorded.'),
('cudy-r700','Networking','Cudy','R700','R700 Multi-WAN VPN Router','CDY',{'Ethernet':'Gigabit','VPN':'PPTP, L2TP, WireGuard, OpenVPN, IPsec'},'Historical listing only','Firmware and hardware revision not recorded.'),
('cudy-m1200-kit','Networking','Cudy','M1200','AC1200 Mesh Wi-Fi Kit','M1200-3PACK_wr_01a',{'Pack':'3 units','Wireless':'867 Mbps on 5 GHz · 300 Mbps on 2.4 GHz'},'Historical listing; model from filename','Confirm exact model/variant before quotation.'),
('seagate-barracuda-1tb','Storage','Seagate','BarraCuda','BarraCuda Laptop Drive','laptop-1tb',{'Capacity':'1 TB','Interface':'SATA','Use':'Laptop'},'Historical family-level listing','Exact part number and dimensions missing.'),
('seagate-barracuda-2tb','Storage','Seagate','BarraCuda','BarraCuda Desktop Drive','Desktop-2TB',{'Capacity':'2 TB','Interface':'SATA','Use':'Desktop'},'Historical family-level listing','Exact part number missing.'),
('seagate-exos-12tb','Storage','Seagate','Exos','Exos Enterprise Drive','EXS',{'Capacity':'12 TB','Interface':'SATA','Form factor':'3.5 inch LFF'},'Historical family-level listing','Exact part number missing.'),
('seagate-skyhawk-8tb','Storage','Seagate','SkyHawk','SkyHawk Surveillance Drive','IRON',{'Capacity':'8 TB','Use':'Surveillance'},'Conflicting legacy image mapping','Filename IRON may indicate another product family; image quarantined pending review.'),
('microsoft-365','Software','Microsoft','Microsoft 365','Microsoft 365 Subscriptions','365',{'Range':'Home & Business subscriptions'},'Historical range listing','Edition, seats and subscription term must be specified.'),
('eset-internet-security','Software','ESET','Internet Security','Internet Security Subscriptions','eset',{'Range':'Home & Business subscriptions'},'Historical range listing','Product name, edition and current replacement require confirmation.'),
('absolute-protection','Software','Absolute',None,'Device Protection Subscriptions','absolute-hm',{'Range':'Home & Office licence subscriptions'},'Historical range listing','Current product naming and entitlement require confirmation.'),
('windows-server-2019','Software','Microsoft','Windows Server 2019','Windows Server 2019','win-server',{'Edition':'2019 editions'},'Historical range listing','Edition, cores, CALs and current licensing rights require review.'),
('apc-surge','Power','APC',None,'Surge Protectors','apc',{'Type':'Surge protection'},'Historical range listing','Model and electrical rating missing; not a UPS.'),
('apc-ups-range','Power','APC',None,'UPS Systems',None,{'Historical range':'650 VA to 10 kVA'},'Historical range claim only','No exact model/image; runtime must be sized to load. Not confirmed inventory.'),
('toshiba-external','Storage','Toshiba','Canvio (filename only)','External Hard Drives','external-hdd-toshiba-canvio-500gb-usb-30',{'Historical range':'Up to 10 TB'},'Conflicting image/range evidence','Filename indicates 500 GB USB 3.0; range text says up to 10 TB. Do not apply range capacity to pictured unit.'),
('ram-range','Components','A-DATA (image only)',None,'Laptop, Desktop & Server RAM','a-data_DRAM_DDR3_4GB',{'Historical range':'Up to 32 GB'},'Conflicting image/range evidence','Filename identifies DDR3 4 GB image; range text is not that pictured module specification.'),
('generic-toners','Printing','Generic',None,'Compatible Toner Cartridges','AFRI',{'References':'36A, 78A, 83A, 85A, 05A, CRG737'},'Historical range listing','Printer compatibility must be checked; no invented yields.')
]
products=[]; mapping=[]
for i,(slug,cat,brand,model,title,stem,specs,status,issue) in enumerate(rows):
    quarantined='quarantined' in issue
    image=None if not stem or quarantined else 'assets/'+stem+'.webp'
    p=dict(id='sc-'+slug,slug=slug,category=cat,subcategory={'Displays':'Monitors','Servers':'Tower servers','Networking':'Routers & wireless','Storage':'Drives','Software':'Licences','Power':'Protection','Components':'Memory','Printing':'Consumables'}[cat],brand=brand,model=model,title=title,shortDescription=' · '.join(list(specs.values())[:2]),specifications=specs,images=[image] if image else [],legacyImage='products/'+stem if stem else None,sourceUrl='https://www.scantop.co.zw/?page_id=1086',evidence='OLD_SCANTOP-WEBSITE-CONTENT.md §6.2; client manifest mapping',verificationStatus=status,availabilityStatus='unknown',catalogueStatus='Historical evidence — not client-approved current catalogue',issues=[issue] if issue else [])
    if slug=='asus-va27ehf':p['manufacturerSource']='https://www.asus.com/uk/displays-desktops/monitors/eye-care/va27ehf/techspec/'
    if slug=='lenovo-st50-v2':p['manufacturerSource']='https://lenovopress.lenovo.com/lp1547-thinksystem-st50-v2-server'
    products.append(p);mapping.append(dict(productId=p['id'],original=p['legacyImage'],rendered=image,status='Quarantined' if quarantined else ('Mapped via export' if image else 'Missing'),issue=issue))
(D/'asset-intelligence/draft-product-registry.json').write_text(json.dumps(products,indent=2),encoding='utf-8')
(D/'asset-intelligence/product-asset-mapping.json').write_text(json.dumps(mapping,indent=2),encoding='utf-8')
(D/'experiments/data.json').write_text(json.dumps(products,indent=2),encoding='utf-8')
for p in (R/'public/assets/categories').glob('*.png'):shutil.copy2(p,D/'experiments/assets'/p.name)
with Image.open('C:/Users/garah/.codex/generated_images/01a26bf6-d09d-7461-b69b-484cf4456bf9/exec-367a36d0-1fc0-4e57-acf8-11a060f820a7.png') as im:
    for width in [768,1536]:
        copy=im.copy();copy.thumbnail((width,width));copy.save(D/'experiments/assets'/f'architecture-{width}.webp',quality=88)
(D/'experiments/generated-originals').mkdir(exist_ok=True)
shutil.copy2('C:/Users/garah/.codex/generated_images/01a26bf6-d09d-7461-b69b-484cf4456bf9/exec-367a36d0-1fc0-4e57-acf8-11a060f820a7.png',D/'experiments/generated-originals/architecture-original.png')
print(f'{len(products)} historical records; uncertain images excluded; original and WebP artwork retained.')
