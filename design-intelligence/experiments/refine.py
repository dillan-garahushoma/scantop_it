from pathlib import Path
p=Path(__file__).resolve().parent/'lab.js';s=p.read_text(encoding='utf-8')
start=s.index('function capDetails(');end=s.index('\nfunction explodedSVG()',start)
s=s[:start]+'''const workplaceRelationships={
 workstations:{products:[['Computers & laptops',url('enquiry','&category=computers-laptops')],['Software & licensing',url('catalogue','&category=Software')]],services:['support','licensing']},
 connectivity:{products:[['Networking equipment',url('catalogue','&category=Networking')]],services:['network']},
 storage:{products:[['Servers',url('catalogue','&category=Servers')],['Storage',url('catalogue','&category=Storage')]],services:['backup']},
 power:{products:[['Power protection',url('catalogue','&category=Power')]],services:['support']},
 printing:{products:[['Printing & consumables',url('catalogue','&category=Printing')]],services:['support','network']},
 security:{products:[['CCTV & surveillance equipment',url('enquiry','&category=cctv-surveillance')]],services:['surveillance']},
 support:{products:[],services:['managed','support']}
};
const explodedImages={workstations:'71G4oiAPpxL.webp',connectivity:'CD-WR3000_b-600x600-1.webp',storage:'Lenovo-ThinkSystem-ST50-v2.webp',power:'apc.webp',printing:'printing-scanning.png',security:'cctv-surveillance.png',support:'office-small.webp'};
function capDetails(id,announceChange=true){
 const c=capabilities.find(c=>c.id===id)||capabilities[0],r=workplaceRelationships[c.id];
 $$('[data-cap]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cap===c.id)));
 $('#cap-details').innerHTML=`<h3>${c.title}</h3><p>${c.text}</p><div>${r.products.map(([label,href])=>`<a href="${href}">${label}</a>`).join('')}${r.services.map(id=>{const service=services.find(s=>s.id===id);return `<a href="${url('enquiry','&intent='+(id==='managed'?'managed':'service')+'&service='+id)}">Discuss ${service.name.toLowerCase()}</a>`}).join('')}</div>`;
 const stage=$('.exploded-stage');if(stage){stage.dataset.active=c.id;$$('.layer',stage).forEach(g=>g.classList.toggle('selected',g.dataset.layer===c.id||c.id==='support'));const image=$('.exploded-mobile img',stage);image.src='assets/'+explodedImages[c.id];image.alt='Representative equipment for '+c.label.toLowerCase();$('.exploded-mobile strong',stage).textContent=c.label;}
 if(announceChange)announce(c.label+' selected');
}
''' +s[end:]
# A dedicated single-equipment mobile view retains legibility instead of shrinking labels.
needle='return `<div class="exploded-stage" data-active="workstations"><svg'
replacement='return `<div class="exploded-stage" data-active="workstations"><figure class="exploded-mobile"><img src="assets/71G4oiAPpxL.webp" width="280" height="240" alt="Representative equipment for workstations"><figcaption><strong>Workstations</strong><span>Illustrative system layer · choose a capability below</span></figcaption></figure><svg'
assert needle in s;s=s.replace(needle,replacement)
# Correct independent right and bottom faces. The former single polygon closed diagonally across the front.
start=s.index('function processObject(');end=s.index('\nfunction processSection',start)
chunk=s[start:end]
old='<path d="M${x} ${y+130}l18 13h162v-130l-18-13" fill="#cdd3d6" stroke="#8b949b" stroke-width="1.5"/>'
new='<path d="M${x+180} ${y}l18 13v130l-18-13z" fill="#c3ccd1" stroke="#8b949b" stroke-width="1.5"/><path d="M${x} ${y+130}h180l18 13H${x+18}z" fill="#dce1e4" stroke="#8b949b" stroke-width="1.5"/>'
assert old in chunk;chunk=chunk.replace(old,new);s=s[:start]+chunk+s[end:]
# Bind the mobile artwork directly to stage copy at each node.
start=s.index('function processSection(');end=s.index('\nconst catState',start)
chunk=s[start:end]
chunk=chunk.replace('M45 50h240v170H65v180h220v170H65v120','M78 70v590')
chunk=chunk.replace("${n%2===0?30:120},${25+n*180}) scale(.8)","${20},${25+n*180}) scale(.6)")
needle=".join('')}</svg></div><div class=\"process-copy\">"
new=""".join('')}</svg><div class="mobile-process-labels">${[['Enquiry','Share a product, procurement list or technical problem.'],['Requirements review','Discuss specifications, context and any missing details.'],['Quotation','Confirm equipment, availability, price and scope in writing.'],['Approval','Agree the quotation and next steps before work proceeds.']].map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div><div class="process-copy">"""
assert needle in chunk;chunk=chunk.replace(needle,new);s=s[:start]+chunk+s[end:]
# Preserve category context for requested equipment without a verified SKU entry.
old="function enquiryPage(){const intent=params.get('intent')||'quotation';const service=services.find(s=>s.id===params.get('service'));"
new="function enquiryPage(){const intent=params.get('intent')||'quotation';const service=services.find(s=>s.id===params.get('service'));const categoryLabel={'computers-laptops':'computers and laptops','cctv-surveillance':'CCTV and surveillance equipment'}[params.get('category')];"
assert old in s;s=s.replace(old,new)
old="${service?`About ${service.name.toLowerCase()}. ${service.prepare}`:'Tell us what you need, where it will be used and any specification you already have.'}"
new="${service?`About ${service.name.toLowerCase()}. ${service.prepare}`:categoryLabel?`Your interest: ${categoryLabel}. Describe the equipment and quantity, or ask for help choosing.`:'Tell us what you need, where it will be used and any specification you already have.'}"
assert old in s;s=s.replace(old,new)
p.write_text(s,encoding='utf-8')
print('Six reviewer corrections applied to interaction/data composition. CSS refinements follow.')
