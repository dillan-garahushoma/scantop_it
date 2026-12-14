async page => {
 const out=[]; const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 const routes=['/','/products','/products/servers-storage','/products/computers-laptops','/products/networking','/products/printing-scanning','/products/cctv-surveillance','/products/power-protection','/products/software-licensing','/products/accessories-peripherals','/products/components-upgrades','/services','/support','/contact','/enquiry'];
 const widths=[[1440,900],[768,1024],[390,844],[375,812],[320,812]];
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [w,h] of widths){
  await page.setViewportSize({width:w,height:h});
  for(const route of routes){
   await page.goto('http://127.0.0.1:5173'+route,{waitUntil:'domcontentloaded'});
   await page.locator('main h1').waitFor({state:'visible',timeout:10000});
   await page.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await document.fonts.ready; await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
   await page.waitForTimeout(150);
   const metrics=await page.evaluate(()=>({title:document.title,h1:document.querySelector('h1')?.innerText,overflow:document.documentElement.scrollWidth>innerWidth,images:[...document.images].map(i=>({src:i.getAttribute('src'),ok:i.naturalWidth>0})),font:getComputedStyle(document.body).fontFamily}));
   const name=(route==='/'?'home':route.slice(1).replaceAll('/','-'))+'-'+w;
   await page.screenshot({path:'design-intelligence/validation/baseline/'+name+'.jpg',fullPage:true,type:'jpeg',quality:75});
   out.push({route,width:w,height:h,...metrics});
  }
 }
 return {browser:await page.evaluate(()=>navigator.userAgent),results:out,errors};
}
