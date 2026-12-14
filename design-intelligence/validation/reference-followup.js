async page => {
 const out=[];
 const refs=[['apple','https://www.apple.com/mac/'],['stripe-contact','https://stripe.com/contact/sales'],['govuk-contact','https://www.gov.uk/contact'],['magic-beam','https://magicui.design/docs/components/animated-beam']];
 for(const [id,url] of refs){const p=await page.context().newPage();p.setDefaultTimeout(4500);try{await p.setViewportSize({width:1440,height:900});await p.goto(url,{waitUntil:'domcontentloaded',timeout:12000});await p.waitForTimeout(800);let action='Scroll into content';
 if(id==='apple'){const laptops=p.getByRole('tab',{name:'Laptops',exact:true});if(await laptops.count()){await laptops.click();action='Activated Laptops category tab'}else{await p.mouse.wheel(0,650);action='Scrolled from category shortcuts into product lineup'}}
 if(id==='stripe-contact'){const b=p.getByRole('button',{name:'Continue',exact:true});if(await b.count()){await b.click();action='Pressed Continue with no email; inspected validation, no data submitted'}}
 if(id==='govuk-contact'){await p.mouse.wheel(0,600);action='Scrolled named service-contact routing list; no contact submitted'}
 if(id==='magic-beam'){await p.mouse.wheel(0,600);action='Scrolled animated connection demonstration and code/dependency documentation'}
 await p.waitForTimeout(400);await p.screenshot({path:'C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9/scantop-'+id+'-interaction.jpg',type:'jpeg',quality:80});out.push({id,action,url:p.url(),text:await p.locator('body').innerText().then(t=>t.slice(0,2200)),tabs:await p.locator('[role="tab"]').evaluateAll(es=>es.map(e=>({name:e.innerText,selected:e.getAttribute('aria-selected')}))),invalid:await p.locator('[aria-invalid=true]').count()});
 }catch(e){out.push({id,error:e.message})}finally{await p.close()}}
 return out;
}
