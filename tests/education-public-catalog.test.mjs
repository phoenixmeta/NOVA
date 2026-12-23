import test from 'node:test';
import assert from 'node:assert/strict';
import {SIGNATURE, ACADEMIC, ARTICULATION, PUBLIC_CATALOG_VERSION, normalizeSignatureQuoteSelection} from '../lib/education-product-catalog.mjs';
import {commercialQuote, newCustomerQuote} from '../lib/education-commercial.mjs';
test('flagship prices, live hours and draft-only status',()=>{
 for(const [sku,amount,offline,online] of [['SIG-FOUNDATION',380000,200,200],['SIG-ELITE',480000,300,200]]){
  const p=SIGNATURE[sku]; assert.equal(p.amount,amount); assert.equal(p.offlineHours,offline); assert.equal(p.onlineHours,online); assert.equal(p.totalHours,offline+online);
  const q=newCustomerQuote({signature:sku});assert.deepEqual(q.lines,[{code:sku,amount}]);assert.equal(q.fixed,amount);assert.equal(q.minimum,amount);assert.equal(q.pending,true);assert.equal(q.status,'DRAFT_ONLY');assert.equal(q.version,PUBLIC_CATALOG_VERSION);
 }
});
test('reject retired options, forged SKU and conflicting selections',()=>{
 for(const selection of [{academic:'100'},{academic:'200'},{academic:'500'},{articulation:'150'},{articulation:'300'},{articulation:'500'},{signature:'forged'},...([{stage:'masters'},{destinations:['hk']},{mainland:true},{bespoke:true},{ordinary:1},{core:true},{indexed:1}].map(v=>({signature:'SIG-ELITE',...v})))])assert.throws(()=>newCustomerQuote(selection));
});
test('historical prices are unchanged; regular applications remain available',()=>{
 for(const [academic,amount] of Object.entries(ACADEMIC))assert.equal(commercialQuote({stage:'research',academic}).fixed,amount);
 for(const [articulation,amount] of Object.entries(ARTICULATION))assert.equal(commercialQuote({articulation}).fixed,amount);
 assert.equal(newCustomerQuote({destinations:['hk']}).fixed,38000);
});


test('public selection links only preselect exact flagship SKU and keep estimates draft-only',()=>{
 for(const sku of ['SIG-FOUNDATION','SIG-ELITE']){
  assert.equal(normalizeSignatureQuoteSelection(sku),sku);
  const q=newCustomerQuote({stage:'undergraduate',signature:normalizeSignatureQuoteSelection(sku)});
  assert.equal(q.fixed,SIGNATURE[sku].amount);assert.equal(q.pending,true);assert.equal(q.status,'DRAFT_ONLY');
 }
 for(const bad of [undefined,null,{},['SIG-FOUNDATION'],['SIG-FOUNDATION','SIG-ELITE'],0,'constructor','__proto__','SIG-FOUNDATION ','SIG-ELITE&amount=1','AC-100','ART-500']){
  assert.equal(normalizeSignatureQuoteSelection(bad),'');
  assert.equal(newCustomerQuote({signature:normalizeSignatureQuoteSelection(bad)}).fixed,0);
 }
});
