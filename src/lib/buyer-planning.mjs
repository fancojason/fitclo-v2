export const tools = {
  'switch-activewear-manufacturer': {
    name: 'Factory switch break-even calculator',
    note: 'Compare the same approved spec and delivery basis. Subtract the new unit cost from the current one and divide transition costs by that difference. Round up to a whole unit.',
    fields: [['Current cost per unit ($)', 12, 'money'], ['Proposed cost per unit ($)', 11.4, 'money'], ['One-time changeover ($)', 900, 'money'], ['Planned units', 3000, 'units']]
  },
  'bulk-activewear-importers': {
    name: 'Landed cost per sellable set',
    note: 'Enter USD amounts for the whole shipment. Include each charge once. Divide total cost by sets available for sale, excluding damaged or incomplete sets.',
    fields: [['Goods and packaging ($)', 20400, 'money'], ['Freight and insurance ($)', 2400, 'money'], ['Other charges not included ($)', 1200, 'money'], ['Sellable sets', 2400, 'units']]
  },
  'creator-activewear-collections': {
    name: 'Restock calculator by size',
    note: 'Run this for one style, color and size at a time. Add your buffer to forecast demand, then deduct sellable stock and confirmed incoming units arriving before your launch.',
    fields: [['Forecast units', 180, 'units'], ['Buffer units', 15, 'count'], ['Sellable units on hand', 36, 'count'], ['Confirmed incoming units', 20, 'count']]
  }
};
const usd = cents => (cents/100).toLocaleString('en-US',{style:'currency',currency:'USD'});
const count = n => n.toLocaleString('en-US');
export function plan(key, values) {
  const fields=tools[key].fields;
  if(values.length!==fields.length || values.some((v,i)=>{
    const kind=fields[i][2];
    return !(kind==='money'? /^\d+(\.\d{1,2})?$/:/^\d+$/).test(String(v)) ||
      +v>10000000 || (kind==='units' && +v===0);
  })) return ['Check your inputs', 'Use nonnegative numbers up to 10 million, whole units, positive quantities for demand or order size and up to two decimals for costs.'];
  const [a,b,c,d]=values.map((v,i)=>fields[i][2]==='money'?Math.round(+v*100):+v);
  if(key==='switch-activewear-manufacturer'){
    const delta=a-b, net=delta*d-c;
    return [delta>0 ? count(Math.ceil(c/delta))+' units to break even' : 'No unit cost advantage',
      'At '+count(d)+' units, estimated '+(net<0?'extra cost':'net savings')+' after changeover: '+usd(Math.abs(net))+'. Excludes changes in defects, returns and delays.'];
  }
  if(key==='bulk-activewear-importers') return [usd((a+b+c)/d)+' per sellable set',usd(a+b+c)+' total for '+count(d)+' sellable sets.'];
  const gap=a+b-c-d;
  return [count(Math.max(0,gap))+' units to replenish',gap<0?count(-gap)+' units above target. Review slow sizes before ordering.':'Check size availability and order minimums before placing a reorder.'];
}
