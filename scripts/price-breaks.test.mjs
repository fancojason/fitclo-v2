import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizedBreaks,breakText} from '../src/lib/price-breaks.mjs';
import {summarizeOrder} from '../src/lib/quote-lines.mjs';

test('compare whole quantities once, ordered, with no default request',()=>{
  assert.deepEqual(normalizedBreaks([200,50,'050',100,99,'0','',-2,'1.2','abc','1e3','10000000']),[50,99,100,200]);
  assert.equal(breakText([], 'pcs'),'');
  assert.match(breakText([50,100,200], 'sets'),/50, 100 and 200 sets separately/);
  assert.match(breakText([30,86], 'pcs',true),/30 y 86 prendas por separado/);
  assert.match(breakText([50], 'auto'),/50 units per style/);
  assert.doesNotMatch(breakText([5,'05'], 'sets',true),/separado|alternativas/);
  assert.match(breakText([1],'pcs'),/1 piece\?/);
  assert.match(breakText([1],'sets',true),/1 conjunto\?/);
});
test('sample units stay singular next to a separate wholesale request',()=>{
 const s=summarizeOrder([{sku:'CK6188',quantity:'1',sample:true,unit:'pcs',details:'M'},{sku:'B-XL35+YK1339',quantity:'1',sample:true,unit:'sets',details:'Black'}]);
 assert.equal(s.quantity,'1 set + 1 piece');
 assert.match(s.brief,/Style CK6188\nSample: 1 piece\nSize: M/);
 assert.ok(s.brief.includes('Style B-XL35+YK1339\nSample: 1 set\nColor / size details: Black'));
});

const style={sku:'8650',unit:'sets',quantity:'5',details:'XS, S, M'};
test('one exact requested quantity appears once, without assuming sample or MOQ',()=>{
 const result=summarizeOrder([style],['5','05']);
 assert.equal(result.quantity,'5 sets');
 assert.equal(result.brief,"I'm interested in style 8650.\nQuantity: 5 sets\nSizes: XS, S, M\n\nCould you please confirm availability and pricing?");
 assert.equal(breakText([5],'sets',false,result.context),'');
});
test('prices are alternatives and do not affect quantity, even with another style',()=>{
 const one=summarizeOrder([style],[20]);
 assert.equal(one.quantity,'5 sets');
 assert.match(one.brief,/also quote the unit price for 20 sets/);
 const multi=summarizeOrder([style,{...style,unit:'pcs',sku:'CK6188',quantity:'20'}],[5,20]);
 assert.equal(multi.quantity,'5 sets + 20 pcs');
 assert.match(multi.brief,/20 sets\?[\s\S]+Style CK6188[\s\S]+5 pieces\?/);
});
test('prices without an order are not totals and size notes are preserved',()=>{
 const result=summarizeOrder([{...style,quantity:''}],[100,30,50,50]);
 assert.ok(result.complete);
 assert.equal(result.quantity,'');
 assert.match(result.brief,/Sizes: XS, S, M[\s\S]*30, 50 and 100 sets separately/);
 assert.doesNotMatch(result.brief,/Quantity:|sample|order total/);
});
test('explicit sample with a wholesale comparison',()=>{
 const s=summarizeOrder([{...style,quantity:'1',sample:true,details:'M'}],[50]);
 assert.equal(s.quantity,'1 set');
 assert.match(s.brief,/Sample: 1 set\nSize: M[\s\S]+wholesale unit price for 50 sets/);
});
test('same style split is compared against its sum, never against a color',()=>{
 const split=summarizeOrder([{...style,quantity:'1',details:'Blue'},{...style,quantity:'19',details:'Black'}],[20,50]);
 assert.equal(split.quantity,'20 sets');
 assert.equal(split.brief.match(/20 sets/g).length,1);
 assert.match(split.brief,/1 set — Blue\n• 19 sets — Black[\s\S]+50 sets/);
 assert.doesNotMatch(split.brief,/sample/);
});

test('one garment in a wholesale color split is not a sample',()=>{
  const summary=summarizeOrder([1,19].map((n,i)=>({sku:'CK6188',quantity:String(n),unit:'pcs',details:['Black','Blue'][i]})));
  assert.equal(summary.quantity,'20 pcs');
  assert.doesNotMatch(summary.brief,/sample/);
});
