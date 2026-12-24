export function summarizeOrder(lines) {
  const totals = {sets:0,pcs:0};
  const entries = [];
  for(const {sku,unit,quantity,details,sample} of lines){
    const qty = Number(quantity);
    if(!sku || !['sets','pcs'].includes(unit) || !Number.isSafeInteger(qty) || qty<1 || qty>9999999) continue;
    totals[unit]+=qty;
    const lineQuantity=qty===1 ? (unit==='sets'?'1 set':'1 piece')+(sample?' (sample)':'') : qty+' '+unit;
    entries.push([sku,lineQuantity,details.trim()].filter(Boolean).join(' | '));
  }
  const quantity=Object.entries(totals).filter(([,n])=>n>0).map(([unit,n])=>n===1?(unit==='sets'?'1 set':'1 piece'):n+' '+unit).join(' + ');
  return {quantity,complete:entries.length===lines.length,brief:entries.length ? ['Quote request: '+quantity,...entries].join('\n'):''};
}
