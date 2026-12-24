// A price break is a comparison, never an order line.
export function normalizedBreaks(values) {
  return [...new Set(values.map(String).filter(s=>/^\d{1,7}$/.test(s)).map(Number).filter(n=>n>0))].sort((a,b)=>a-b);
}
export function breakText(values, unit, es=false) {
  const nums=normalizedBreaks(values);
  if(!nums.length)return '';
  const counts=nums.join(' / ');
  const label=unit==='sets' ? (es?'conjuntos':'sets') : unit==='pcs' ? (es?'prendas':'pieces') :
    (es?'conjuntos o prendas según el modelo':'sets for matching sets, pieces for individual garments');
  return es ? 'Cotiza el precio unitario por modelo para '+counts+' '+label+'. Son alternativas, no se suman.'
    : 'Please quote unit prices per style at '+counts+' '+label+'. These are alternative quantities, not an order total.';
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
  const text=(unit=box.dataset.unit)=>{
    const es=box.dataset.lang==='es';
    const nums=values();
    const title=unit==='sets' ? (es?'conjuntos':'sets') : unit==='pcs' ? (es?'prendas':'pieces') :
      (es?'según el modelo':'per style');
    box.querySelector('[data-price-unit]').textContent=title;
    const message=breakText(nums,unit,es);
    box.querySelector('[data-price-output]').textContent=custom.validity.valid?message:
      (es?'Introduce una cantidad entera positiva.':'Enter a positive whole number for the other quantity.');
    return message;
  };
  return {values,load,text};
}
