async page => {
 const selected=[['home-a','prototype.html?view=home-a'],['home-b','prototype.html?view=home-b'],['catalogue','prototype.html?view=catalogue'],['monitor','prototype.html?view=detail&id=sc-asus-va27ehf'],['server','prototype.html?view=detail&id=sc-lenovo-st50-v2'],['workplace','prototype.html?view=workplace'],['exploded','prototype.html?view=exploded'],['process','prototype.html?view=process'],['services','prototype.html?view=services'],['support','prototype.html?view=support'],['contact','prototype.html?view=contact'],['enquiry','prototype.html?view=enquiry'],['managed','prototype.html?view=enquiry&intent=managed&service=managed'],['typography','type.html'],['review','index.html']];
 const batch=Number(new URL(page.url()).searchParams.get('captureBatch')||0);const widths=[[1440,900],[768,1024],[390,844],[375,812],[320,812]];
 const out=[];const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{window.labMetrics={cls:0,lcp:0};try{new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)window.labMetrics.cls+=e.value})).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{window.labMetrics.lcp=l.getEntries().at(-1).startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch{}});
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const [w,h] of widths){
  await page.setViewportSize({width:w,height:h});
  for(const [id,path] of selected.slice(batch,batch+5)){
   const response=await page.goto('http://127.0.0.1:4178/'+path,{waitUntil:'networkidle',timeout:12000});
   await page.locator('h1').first().waitFor({state:'visible',timeout:8000});
   await page.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});
   await page.evaluate(()=>window.scrollTo(0,0));
   await page.screenshot({path:`design-intelligence/validation/captures/${id}-${w}.jpg`,fullPage:true,type:'jpeg',quality:78});
   await page.screenshot({path:`design-intelligence/validation/captures/${id}-${w}-viewport.jpg`,type:'jpeg',quality:82});
   out.push({id,path,width:w,height:h,status:response.status(),...await page.evaluate(()=>({title:document.title,scrollWidth:document.documentElement.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth,images:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.getAttribute('src')),fonts:[...document.fonts].map(f=>({family:f.family,status:f.status,weight:f.weight})),fontRequests:performance.getEntriesByType('resource').filter(r=>r.name.includes('.woff2')).map(r=>({name:r.name,encoded:r.encodedBodySize,decoded:r.decodedBodySize,duration:r.duration})),resourceBytes:performance.getEntriesByType('resource').reduce((a,r)=>a+r.encodedBodySize,0),fcp:performance.getEntriesByType('paint').find(p=>p.name==='first-contentful-paint')?.startTime,domReady:performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd,...window.labMetrics,clipCandidates:[...document.querySelectorAll('h1,h2,p,a,button,label,input')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left<-2)&&!e.closest('dialog,.sr,.skip,.hero,.table-scroll')}).slice(0,12).map(e=>({tag:e.tagName,text:e.innerText?.slice(0,60),left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right}))}))});
  }
 }
 return {conditions:'Microsoft Edge, localhost static HTTP, warm browser cache across samples, no CPU/network throttling, reduced motion, screenshots after fonts and image decode. Metrics are observations, not Lighthouse scores.',browser:await page.evaluate(()=>navigator.userAgent),results:out,errors};
}
