import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiry, enquiryPayload, enquiryText } from '../src/lib/enquiry-model.js';
import { sendEnquiry } from '../src/lib/enquiry-delivery.js';
import { discoveryAssets } from '../scripts/discovery-assets.js';
const valid={name:'Test Customer',email:'test@example.com',phone:'',preferred:'email',message:'Please discuss the network requirement.'};
test('reply preference requires its matching contact, and rejects malformed contacts',()=>{
 assert.deepEqual(validateEnquiry(valid),{});
 assert.match(validateEnquiry({...valid,email:'wrong'}).email,/valid email/);
 assert.ok(validateEnquiry({...valid,preferred:'whatsapp'}).phone);
 assert.ok(validateEnquiry({...valid,phone:'-------'}).phone);
 assert.deepEqual(validateEnquiry({...valid,email:'',phone:'+263719204596',preferred:'whatsapp'}),{});
});
test('support requires a device and useful symptoms, quotation can use exact selected equipment',()=>{
 assert.ok(validateEnquiry(valid,'support').device);
 assert.ok(validateEnquiry({...valid,message:'oops'},'support').message);
 assert.deepEqual(validateEnquiry({...valid,device:'Office Wi-Fi'},'support'),{});
 assert.deepEqual(validateEnquiry({...valid,message:''},'quotation',[{productId:'known'}]),{});
});
test('payload strips unknown data, caps free text and canonicalizes exact equipment',()=>{
 const p=enquiryPayload({...valid,name:' Test Customer ',message:'x'.repeat(6000),password:'not retained'},{intent:'quotation',items:[{productId:'known',name:'changed',quantity:3}],notes:'Compatibility with existing devices.'},id=>id==='known'?{id,category:'networking',name:'Canonical model',subcategory:'Routers'}:undefined);
 assert.equal(p.name,'Test Customer');assert.equal(p.message.length,5000);assert.equal(p.password,undefined);
 assert.deepEqual(p.items,[{kind:'product',productId:'known',name:'Canonical model',quantity:3}]);
 assert.match(enquiryText(p),/UNSENT/);assert.match(enquiryText(p),/3 × Canonical model \[known\]/);
});
test('no delivery integration never falls back to mailto or a fake receipt',async()=>{await assert.rejects(sendEnquiry(valid),/not connected/)});
test('unsent summary omits empty optional rows without losing section breaks',()=>{
 const summary=enquiryText(enquiryPayload(valid));
 assert.ok(!summary.includes('\n\n\n'));
 assert.match(summary,/locally\n\nName:/);
 assert.match(summary,/Preferred reply: email\n\nPlease discuss/);
 assert.ok(!summary.includes('Organisation:'));
});
test('explicit test transport confirms only a delivered reference and preserves failure',async()=>{
 await assert.rejects(sendEnquiry(valid,async()=>({ok:true})),/not confirmed/);
 await assert.rejects(sendEnquiry(valid,async()=>({delivered:true,reference:''})),/not confirmed/);
 await assert.rejects(sendEnquiry(valid,async()=>{throw Error('mock unavailable')}),/mock unavailable/);
 assert.deepEqual(await sendEnquiry(valid,async p=>({delivered:true,reference:'MOCK-ONLY-1',name:p.name})),{delivered:true,reference:'MOCK-ONLY-1',name:valid.name});
});
test('discovery stays private without an approved origin; configured sitemap contains real detail URLs',()=>{
 assert.deepEqual(discoveryAssets(''),{'robots.txt':'User-agent: *\nDisallow: /\n'});
 const result=discoveryAssets('https://approved.example');assert.match(result['sitemap.xml'],/https:\/\/approved.example\/products\/computers-laptops\/asus-va27ehf/);
 assert.throws(()=>discoveryAssets('https://example.com/wrong-path'));
 assert.throws(()=>discoveryAssets('http://example.com'));
});
