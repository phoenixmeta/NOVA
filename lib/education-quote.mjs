import {DESTINATIONS,PRICES} from './education-product-catalog.mjs';
export {DESTINATIONS,PRICES};
export function calculateQuote({destinations=[],mainland=false,ordinary=0,indexed=0,core=false,sci=false,professor=false,bespoke=false}={}) {
 const n=new Set(destinations.filter(id=>DESTINATIONS.some(d=>d[0]===id))).size;
 const quantity=v=>Number.isSafeInteger(v)&&v>=0&&v<=20?v:0;
 const admissions=n?PRICES.base+(n-1)*PRICES.extra:0;
 const fixed=admissions+(mainland?PRICES.mainland:0)+quantity(ordinary)*PRICES.ordinary;
 const pending=Boolean(indexed||core||sci||professor||bespoke||mainland);
 return {admissions,fixed,minimum:fixed+quantity(indexed)*PRICES.indexedMinimum+(bespoke?PRICES.bespokeMinimum:0),pending};
}

