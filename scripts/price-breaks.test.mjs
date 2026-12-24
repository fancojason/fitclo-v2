import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizedBreaks,breakText} from '../src/lib/price-breaks.mjs';
import {summarizeOrder} from '../src/lib/quote-lines.mjs';

test('compare whole quantities once, ordered, with no default request',()=>{
  assert.deepEqual(normalizedBreaks([200,50,'050',100,99,'0','',-2,'1.2','abc','1e3','10000000']),[50,99,100,200]);
  assert.equal(breakText([], 'pcs'),'');
  assert.match(breakText([50,100,200], 'sets'),/50 \/ 100 \/ 200 sets/);
  assert.match(breakText([30,86], 'pcs',true),/30 \/ 86 prendas/);
  assert.match(breakText([50], 'auto'),/matching sets, pieces for individual garments/);
});
test('sample units stay singular next to a separate wholesale request',()=>{
 const s=summarizeOrder([{sku:'CK6188',quantity:'1',sample:true,unit:'pcs',details:'M'},{sku:'B-XL35+YK1339',quantity:'1',sample:true,unit:'sets',details:'Black'}]);
 assert.equal(s.quantity,'1 set + 1 piece');
 assert.match(s.brief,/CK6188 \| 1 piece \(sample\) \| M/);
 assert.ok(s.brief.includes('B-XL35+YK1339 | 1 set (sample) | Black'));
});

test('one garment in a wholesale color split is not a sample',()=>{
  const summary=summarizeOrder([1,19].map((n,i)=>({sku:'CK6188',quantity:String(n),unit:'pcs',details:['Black','Blue'][i]})));
  assert.equal(summary.quantity,'20 pcs');
  assert.doesNotMatch(summary.brief,/sample/);
});
