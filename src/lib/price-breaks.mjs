// A price break is a comparison, never an order line.
export function normalizedBreaks(values) {
  return [...new Set(values.map(String).filter(s=>/^\d{1,7}$/.test(s)).map(Number).filter(n=>n>0))].sort((a,b)=>a-b);
}
export function breakText(values, unit, es=false, {base=0, sample=false, perStyle=false}={}) {
  const nums=normalizedBreaks(values);
  if(!nums.length)return '';
  // Skip only an exact wholesale match for this SKU, never a sample or another style.
  const tiers=nums.filter(n=>sample || n!==base);
  if(!tiers.length)return '';
  const many=tiers.length>1;
  const counts=many ? tiers.slice(0,-1).join(', ')+(es?' y ':' and ')+tiers.at(-1) : String(tiers[0]);
  const singular=tiers.at(-1)===1;
  const label=unit==='sets' ? (es?'conjunto':'set') : unit==='pcs' ? (es?'prenda':'piece') : (es?'unidad':'unit');
  const plural=label==='unidad'?'unidades':label+'s';
  const amount=counts+' '+(singular?label:plural);
  const scope=perStyle||unit==='auto' ? (es?' por modelo':' per style'):'';
  const extra=sample||base>0;
  if(es){
    const what=many?'los precios unitarios':'el precio unitario';
    return '¿Podrían '+(extra?'también ':'')+'cotizar '+what+(sample?' al por mayor':'')+' para '+amount+scope+(many?' por separado':'')+'?';
  }
  const what=(many?'':'the ')+(sample?'wholesale ':'')+(many?'unit prices':'unit price');
  return 'Could you '+(extra?'also ':'')+'quote '+what+' for '+amount+scope+(many?' separately':'')+'?';
}
export function pricePicker(root) {
  const box=root.querySelector('[data-price-breaks]');
  if(!box) return {values:()=>[],load:()=>{},text:()=>''};
  const checks=[...box.querySelectorAll('[data-price]')];
  const custom=box.querySelector('[data-other]');
  const values=()=>normalizedBreaks([...checks.filter(b=>b.checked).map(b=>b.value),custom.value]);
  const load=(saved=[])=>{
    const nums=normalizedBreaks(saved).map(String);
    for(const b of checks)b.checked=nums.includes(b.value);
    custom.value=nums.find(s=>!checks.some(b=>s===b.value))||'';
  };
  const text=(unit=box.dataset.unit,context={})=>{
    const es=box.dataset.lang==='es';
    const nums=values();
    const title=unit==='sets' ? (es?'conjuntos':'sets') : unit==='pcs' ? (es?'prendas':'pieces') :
      (es?'según el modelo':'per style');
    box.querySelector('[data-price-unit]').textContent=title;
    const message=breakText(nums,unit,es,context);
    const same=nums.length&&!message ? (es?'Esta cantidad ya está incluida en tu solicitud.':'This quantity is already in your request.'):'';
    box.querySelector('[data-price-output]').textContent=custom.validity.valid?message||same:
      (es?'Introduce una cantidad entera positiva.':'Enter a positive whole number for the other quantity.');
    return message;
  };
  return {values,load,text};
}
