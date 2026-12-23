import {calculateQuote} from './education-quote.mjs';
import {DESTINATIONS,PRICES,CATALOG_VERSION,MASTERS,ACADEMIC,DOCTORAL,ARTICULATION,SCHOOL_PLANS,PUBLIC_CATALOG_VERSION,SIGNATURE} from './education-product-catalog.mjs';
export {CATALOG_VERSION,MASTERS,ACADEMIC,DOCTORAL,ARTICULATION,SCHOOL_PLANS};
export function commercialQuote(input={}){
 const {stage='undergraduate',masters='',academic='',doctoral=[],interviews=0,extraSupervisors=0,schoolPlan='',schoolStage='',articulation='',...selection}=input;
 if(!['undergraduate','masters','doctoral','research','school'].includes(stage))throw new Error('Invalid stage');
 const qty=n=>{if(!Number.isSafeInteger(n)||n<0||n>20)throw new Error('Invalid quantity');return n};
 for(const k of ['ordinary','indexed'])qty(selection[k]??0);
 for(const k of ['mainland','core','sci','professor','bespoke'])if(selection[k]!==undefined&&typeof selection[k]!=='boolean')throw new Error('Invalid flag');
 if(selection.destinations!==undefined&&(!Array.isArray(selection.destinations)||selection.destinations.some(id=>!DESTINATIONS.some(d=>d[0]===id))))throw new Error('Invalid destination');
 if(stage!=='undergraduate'&&(selection.destinations?.length||selection.mainland))throw new Error('Incompatible undergraduate selection');
 if(selection.bespoke&&(selection.destinations?.length||masters||!['undergraduate','masters'].includes(stage)))throw new Error('Incompatible bespoke selection');
 if(masters&&(stage!=='masters'||!Object.hasOwn(MASTERS,masters)))throw new Error('Invalid masters plan');
 if(academic&&!Object.hasOwn(ACADEMIC,academic))throw new Error('Invalid academic plan');
 if(!Array.isArray(doctoral)||doctoral.some(k=>!Object.hasOwn(DOCTORAL,k)))throw new Error('Invalid doctoral service');
 if(stage!=='doctoral'&&(doctoral.length||interviews||extraSupervisors))throw new Error('Incompatible doctoral selection');
 const ds=[...new Set(doctoral)];if(ds.includes('full')&&ds.length>1)throw new Error('Duplicate doctoral package');
 if(schoolPlan&&(!SCHOOL_PLANS.includes(schoolPlan)||stage!=='school'||!['kindergarten','primary','secondary'].includes(schoolStage)))throw new Error('Invalid school plan');
 if(schoolStage&&(!schoolPlan||stage!=='school'))throw new Error('Invalid school stage');
 if(articulation&&(!Object.hasOwn(ARTICULATION,articulation)||stage!=='undergraduate'||selection.destinations?.length||selection.bespoke||selection.mainland||academic))throw new Error('Incompatible articulation plan');
 const q=calculateQuote(selection);const lines=[];
 const add=(code,amount)=>{if(amount)lines.push({code,amount})};
 add('UG-BASE-EXT',q.admissions);add('UG-CN',selection.mainland?PRICES.mainland:0);add('RES-ORDINARY',(selection.ordinary??0)*PRICES.ordinary);
 add('PG-'+masters,MASTERS[masters]);add('AC-'+academic,ACADEMIC[academic]);for(const k of ds)add('PHD-'+k,DOCTORAL[k]);add('PHD-INTERVIEW',qty(interviews)*PRICES.interview);add('PHD-EXTRA-SUPERVISOR',qty(extraSupervisors)*PRICES.extraSupervisor);
 add('ART-'+articulation,ARTICULATION[articulation]);
 const variable=[];if(selection.indexed)variable.push({code:'RES-INDEXED',quantity:selection.indexed,minimum:selection.indexed*PRICES.indexedMinimum,maximum:selection.indexed*PRICES.indexedMaximum});
 for(const [key,code] of [['core','RES-CORE'],['sci','RES-SCI'],['professor','RES-PROFESSOR']])if(selection[key])variable.push({code,quantity:1,minimum:null});
 if(selection.bespoke)variable.push({code:'BESPOKE',quantity:1,minimum:PRICES.bespokeMinimum});
 if(schoolPlan)variable.push({code:'SCHOOL-'+schoolPlan,quantity:1,minimum:schoolPlan==='launch'?PRICES.schoolMinimum:null});
 const fixed=lines.reduce((s,l)=>s+l.amount,0);const minimum=fixed+variable.reduce((sum,l)=>sum+(l.minimum??0),0);
 return {version:CATALOG_VERSION,currency:'CNY',lines,variable,fixed,minimum,pending:q.pending||stage==='doctoral'||Boolean(academic)||Boolean(masters)||Boolean(schoolPlan)||Boolean(articulation),status:'DRAFT_ONLY'};
}
export function agreementDraft(selection){const quote=commercialQuote(selection);return {schema:'education-agreement-draft.v1',quote,selection:structuredClone(selection),status:'UNSIGNED_DRAFT',payment:'OFFLINE_AFTER_SIGNING',signable:false,required:['verified_parties','approved_scope','approved_refund_terms','third_party_fees','approved_template','final_price']};}


// New-customer quote validation. Legacy commercialQuote and agreementDraft
// remain compatibility calculators only; they do not create orders or entitlements.
export function newCustomerQuote(input={}) {
 const {signature='',academic='',articulation='',...selection}=input;
 if(academic!==''||articulation!=='')throw new Error('Historical package unavailable for new customer quotes');
 if(typeof signature!=='string')throw new Error('Invalid signature plan');
 const q=commercialQuote(selection);
 if(!signature)return {...q,version:PUBLIC_CATALOG_VERSION};
 if(!Object.hasOwn(SIGNATURE,signature)||(selection.stage??'undergraduate')!=='undergraduate'||q.lines.length||q.variable.length||q.pending)throw new Error('Incompatible signature plan');
 const plan=SIGNATURE[signature];
 return {...q,version:PUBLIC_CATALOG_VERSION,lines:[{code:signature,amount:plan.amount}],fixed:plan.amount,minimum:plan.amount,pending:true};
}
