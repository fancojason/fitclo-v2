export const standard = {style:200, color:100};
export const setTerms = 'For custom matching sets, Fitclo normally requires 200 complete sets per style and at least 100 sets per color within that style.';
export const pilotTerms = 'For selected orders, Fitclo can consider 50 sets per style per color. Ask for written confirmation of both minimums and pricing for your exact design, fabric and color split before planning a smaller run.';

const usd = cents => (cents/100).toLocaleString('en-US',{style:'currency',currency:'USD'});
export function compareSets(split, currentStyle, currentColor, oldPrice, newPrice, setup) {
  const quantities=String(split).split(/[,，]/).map(v=>v.trim());
  if(quantities.length>20 || quantities.some(q=>!/^[1-9]\d{0,4}$/.test(q))) return null;
  if([currentStyle,currentColor].some(q=>!/^\d{1,6}$/.test(q))) return null;
  const costs=[oldPrice,newPrice,setup];
  if(costs.some(v=>!/^\d{1,6}(?:\.\d{1,2})?$/.test(v)) || +oldPrice===0 || +newPrice===0) return null;
  const [oldCents,newCents,fees]=costs.map(v=>Math.round(Number(v)*100));
  const needed=quantities.reduce((n,q)=>n+Number(q),0);
  const order=(style,color)=>Math.max(style,quantities.reduce((n,q)=>n+Math.max(+q,color),0));
  const before=order(+currentStyle,+currentColor);
  const after=order(standard.style,standard.color);
  const delta=before*oldCents-after*newCents-fees;
  const rate=newCents-oldCents;
  return {
    before,after,needed,delta,
    current:before+' sets · '+usd(before*oldCents)+' · '+(before-needed)+' extra',
    proposed:after+' sets · '+usd(after*newCents+fees)+' · '+(after-needed)+' extra',
    result:(rate===0?'Same price per set.':usd(Math.abs(rate))+(rate>0?' more':' less')+' per set.')+' '+
      (delta===0?'Same first-order spend.':usd(Math.abs(delta))+(delta>0?' less':' more')+' to place the first order.'),
    note:after>needed?'Your split falls below a standard minimum. Ask whether a smaller run is possible before ordering.':'Your split meets the standard set minimums. Confirm pricing and production availability.'
  };
}
