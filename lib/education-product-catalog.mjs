// Public catalogue only: no procurement costs or offline discounts.
export const CATALOG_VERSION='education-commercial-v1.1-candidate';
export const DESTINATIONS=Object.freeze([['hk','中国香港','Hong Kong'],['mo','中国澳门','Macao'],['uk','英国','United Kingdom'],['us','美国','United States'],['au','澳大利亚','Australia'],['ca','加拿大','Canada']].map(destination => Object.freeze(destination)));
export const PRICES=Object.freeze({base:38000,extra:5000,mainland:15000,ordinary:3000,indexedMinimum:8000,indexedMaximum:18000,bespokeMinimum:100000,schoolMinimum:19800,discovery:39.9,review:980,interview:1000,extraSupervisor:1000});
export const MASTERS=Object.freeze({launch:19800,premium:39800,elite:80000});
export const ACADEMIC=Object.freeze({'100':138000,'200':198000,'500':398000});
export const ARTICULATION=Object.freeze({'150':138000,'300':258000,'500':398000});
export const DOCTORAL=Object.freeze({cv:3200,ps:4200,references:3600,outreach:10000,proposal:14000,full:35000});
export const SCHOOL_PLANS=Object.freeze(['launch','plus','elite','bespoke']);
export function priceText(value,locale='zh'){return (locale==='zh'?'¥':'RMB ')+value.toLocaleString('en-US');}

// New-customer catalogue. Legacy ACADEMIC/ARTICULATION are historical compatibility values.
export const PUBLIC_CATALOG_VERSION='education-commercial-v1.2-candidate';
export const SIGNATURE=Object.freeze({
 'SIG-FOUNDATION':Object.freeze({amount:380000,offlineHours:200,onlineHours:200,totalHours:400,cn:'香港优质高校升学保障目标',en:'Hong Kong quality-university progression support target'}),
 'SIG-ELITE':Object.freeze({amount:480000,offlineHours:300,onlineHours:200,totalHours:500,cn:'香港前八大升学保障目标',en:'Hong Kong top-eight university progression support target'})
});

// Only public product codes can be carried into a voluntary local quote. No eligibility, identity, price or authorization is derived from a link.
/** @param {unknown} value */
export function normalizeSignatureQuoteSelection(value) {
 return value === 'SIG-FOUNDATION' || value === 'SIG-ELITE' ? value : '';
}
