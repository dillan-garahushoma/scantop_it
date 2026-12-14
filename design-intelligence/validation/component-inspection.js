async page => {
 await page.locator('h1').first().waitFor({timeout:6000});await page.screenshot({path:'C:/Users/garah/.codex/visualizations/2026/12/12/01a26bf6-d09d-7461-b69b-484cf4456bf9/scantop-21st-component.jpg',type:'jpeg',quality:80});
 return {url:page.url(),title:await page.title(),text:await page.locator('body').innerText().then(t=>t.slice(0,6500)),links:await page.locator('a').evaluateAll(es=>es.filter(e=>/preview|license|terms/i.test(e.innerText)).map(e=>({text:e.innerText,url:e.href}))),buttons:await page.locator('button').evaluateAll(es=>es.slice(0,20).map(e=>({text:e.innerText,name:e.getAttribute('aria-label')})))};
}
