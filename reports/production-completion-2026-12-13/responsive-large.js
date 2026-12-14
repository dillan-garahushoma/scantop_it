async page=>{
 const out=[],errors=[],failed=[];page.setDefaultTimeout(7000);page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)failed.push({status:r.status(),url:r.url()})});
 for(const width of [1024,1366,1440]){await page.setViewportSize({width,height:width<768?844:900});for(const [id,path] of [['home','/'],['catalogue','/products'],['category','/products/servers-storage'],['detail','/products/computers-laptops/asus-va27ehf'],['services','/services'],['support','/support'],['contact','/contact'],['enquiry','/enquiry'],['privacy','/privacy']]){
 await page.goto('http://127.0.0.1:5173'+path,{waitUntil:'networkidle'});await page.locator('main h1').waitFor();await page.evaluate(async()=>{await document.fonts.ready;document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});await page.evaluate(()=>scrollTo(0,0));
 const report=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,broken:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.currentSrc||i.src),h1:document.querySelector('main h1')?.textContent,title:document.title,titleCount:document.querySelectorAll('title').length,descriptionCount:document.querySelectorAll('meta[name=description]').length,unlabeled:[...document.querySelectorAll('main input,main select,main textarea')].filter(i=>!i.labels?.length&&!i.getAttribute('aria-label')).map(i=>i.outerHTML.slice(0,160))}));
 await page.screenshot({path:`reports/production-completion-2026-12-13/captures/final-${id}-${width}.jpg`,fullPage:true,type:'jpeg',quality:78});out.push({id,width,...report});}}
 return{out,errors,failed};
}

