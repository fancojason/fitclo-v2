import { breakText, normalizedBreaks } from './price-breaks.mjs';

const amount=(n,unit)=>n+' '+(unit==='sets'?(n===1?'set':'sets'):(n===1?'piece':'pieces'));
function preference(text) {
  if(!text)return '';
  const sizes=text.split(/[\s,/]+/).filter(Boolean);
  if(sizes.length && sizes.every(s=>/^(?:XXXS|XXS|XS|S|M|L|XL|XXL|XXXL|[2-9]XL)$/i.test(s))){
    return (sizes.length===1?'Size: ':'Sizes: ')+text;
  }
  return 'Color / size details: '+text;
}

function styleBrief({sku,unit,rows},tiers,multiple) {
  const ordered=rows.filter(row=>row.qty && !row.sample);
  const samples=rows.filter(row=>row.sample);
  const total=ordered.reduce((n,row)=>n+row.qty,0);
  const lines=[multiple?'Style '+sku:"I'm interested in style "+sku+'.'];
  for(const row of samples){
    lines.push('Sample: '+amount(1,unit),preference(row.details));
  }
  if(total)lines.push('Quantity: '+amount(total,unit));
  if(ordered.length>1){
    for(const row of ordered)lines.push('• '+amount(row.qty,unit)+(row.details?' — '+row.details:''));
  }else if(ordered.length)lines.push(preference(ordered[0].details));
  for(const row of rows.filter(r=>!r.qty))lines.push(preference(row.details));

  const questions=[];
  if(samples.length)questions.push('Could you confirm the sample price and shipping cost?');
  if(total)questions.push('Could you please confirm availability and pricing?');
  const ask=breakText(tiers,unit,false,{base:total,sample:!!samples.length&&!total});
  if(ask)questions.push(ask);
  return [lines.filter(Boolean).join('\n'),questions.join(samples.length?'\n\n':'\n')].filter(Boolean).join('\n\n');
}

// Only classify explicit choices. A duplicate break at the same style total
// is already covered by the quote, including quantities split across colors.
function orderIntent(styles,tiers){
  const kinds=new Set();
  if(!styles.length && tiers.length)kinds.add('price_only');
  for(const {rows} of styles){
    const total=rows.reduce((n,r)=>r.sample?n:n+r.qty,0);
    if(total)kinds.add('style_quote');
    if(rows.some(r=>r.sample))kinds.add('sample');
    if(tiers.some(n=>n!==total))kinds.add('price_only');
  }
  return kinds.size>1?'mixed':kinds.values().next().value||'general';
}

export function summarizeOrder(lines,values=[]) {
  const tiers=normalizedBreaks(values);
  const totals = {sets:0,pcs:0};
  const groups=new Map();
  let complete=true;
  for(const {sku,unit,quantity,details,sample} of lines){
    const priceOnly=!!tiers.length && !String(quantity??'').trim();
    const qty = Number(quantity);
    if(!sku || !['sets','pcs'].includes(unit) || (!priceOnly && (!Number.isSafeInteger(qty) || qty<1 || qty>9999999))){
      complete=false;
      continue;
    }
    if(!priceOnly)totals[unit]+=qty;
    if(!groups.has(sku))groups.set(sku,{sku,unit,rows:[]});
    groups.get(sku).rows.push({qty:priceOnly?0:qty,sample:!!sample&&qty===1,details:details.trim()});
  }
  const quantity=Object.entries(totals).filter(([,n])=>n>0).map(([unit,n])=>n===1?(unit==='sets'?'1 set':'1 piece'):n+' '+unit).join(' + ');
  const styles=[...groups.values()];
  const brief=styles.map(g=>styleBrief(g,tiers,groups.size>1)).join('\n\n');
  const context=styles.length===1 ? {
    base:styles[0].rows.reduce((sum,row)=>sum+(row.sample?0:row.qty),0),
    sample:styles[0].rows.every(row=>row.sample)
  } : {perStyle:true};
  const intent=complete?orderIntent(styles,tiers):'general';
  return {quantity,complete,brief,context,intent};
}
