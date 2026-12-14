async page => {
 const refs=[
 ['apple','https://www.apple.com/mac/'],['bh','https://www.bhphotovideo.com/'],['dell','https://www.dell.com/en-us/shop/servers-storage-and-networking/sf/poweredge'],['bo','https://www.bang-olufsen.com/en/us'],
 ['nothing','https://nothing.tech/'],['cisco','https://www.cisco.com/'],['lenovo','https://www.lenovo.com/us/en/servers-storage/servers/'],['framework','https://frame.work/'],
 ['eaton','https://www.eaton.com/us/en-us.html'],['schneider','https://www.se.com/ww/en/'],['logitech','https://www.logitech.com/en-us'],['asus','https://www.asus.com/displays-desktops/monitors/eye-care/va27ehf/'],
 ['apple-support','https://support.apple.com/'],['govuk-contact','https://www.gov.uk/contact'],['stripe-contact','https://stripe.com/contact/sales'],['teenage','https://teenage.engineering/'],
 ['awwwards','https://www.awwwards.com/websites/'],['recent','https://www.recent.design/'],['landbook','https://land-book.com/'],['lapa','https://www.lapa.ninja/'],
 ['21st','https://21st.dev/community/components/accordion'],['magic-beam','https://magicui.design/docs/components/animated-beam'],['reactbits','https://reactbits.dev/text-animations/split-text'],['legacy','https://www.scantop.co.zw/?page_id=1086'],
 ['muuto','https://www.muuto.com/'],['vitra','https://www.vitra.com/en-us/home'],['usm','https://www.usm.com/en-us/'],['synology','https://www.synology.com/en-global'],
 ['ubiquiti','https://ui.com/'],['backblaze','https://www.backblaze.com/'],['nhs','https://www.nhs.uk/contact-us/'],['asus-uk','https://www.asus.com/uk/displays-desktops/monitors/eye-care/va27ehf/'],
 ['baymard','https://baymard.com/blog/ecommerce-search-results'],['braun','https://us.braun.com/en-us'],['bo-global','https://www.bang-olufsen.com/'],['supermicro','https://www.supermicro.com/en/products/tower'],
 ['fairphone','https://www.fairphone.com/'],['sonos','https://www.sonos.com/en-us/home'],['dyson','https://www.dyson.com/'],['qnap','https://www.qnap.com/en/'],
 ['netgear','https://www.netgear.com/business/'],['arista','https://www.arista.com/en/'],['ibm','https://www.ibm.com/'],['nvidia','https://www.nvidia.com/en-us/'],
 ['casa-momo','https://www.casamomo.at/'],['pda','https://pda.archi/en'],['polpharma','https://www.polpharmabiologics.com/'],['monument','https://monument.tv/']
 ];
 const start=Number(new URL(page.url()).searchParams.get('batch')||0); const selected=refs.slice(start,start+4);
 return await Promise.all(selected.map(async ([id,url])=>{
  const tab=await page.context().newPage();const states=[];
  try{
   await tab.goto(url,{waitUntil:'domcontentloaded',timeout:14000});
   for(const [width,height] of [[1440,900],[390,844]]){
    await tab.setViewportSize({width,height}); await tab.waitForTimeout(900);
    const state=await tab.evaluate(()=>({title:document.title,url:location.href,h1:[...document.querySelectorAll('h1')].map(x=>x.innerText).slice(0,4),headings:[...document.querySelectorAll('h2')].slice(0,7).map(x=>x.innerText),text:document.body.innerText.slice(0,3800),fonts:[...new Set([...document.querySelectorAll('h1,h2,nav,p')].slice(0,30).map(x=>getComputedStyle(x).fontFamily))],buttons:[...document.querySelectorAll('button')].slice(0,18).map(x=>({text:x.innerText,label:x.getAttribute('aria-label'),expanded:x.getAttribute('aria-expanded')}))}));
    await tab.screenshot({path:'C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9/scantop-'+id+'-'+width+'.jpg',type:'jpeg',quality:74,timeout:5000});
    states.push({width,height,...state});
   }
   await tab.mouse.wheel(0,650);await tab.waitForTimeout(350);
   await tab.screenshot({path:'C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9/scantop-'+id+'-scrolled.jpg',type:'jpeg',quality:74,timeout:5000});
   return {id,url,status:'Reached; visual and DOM evidence captured',states,scrollState:await tab.evaluate(()=>({y:scrollY,text:document.body.innerText.slice(0,600)}))};
  }catch(e){return {id,url,status:'Blocked or timed out',error:e.message,states};}
  finally{await tab.close();}
 }));
}
