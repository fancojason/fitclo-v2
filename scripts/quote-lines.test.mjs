import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeOrder } from '../src/lib/quote-lines.mjs';
test('wholesale totals stay separate across colors, pieces and sets',()=>{
 const row={sku:'NY6189+LBK6189',unit:'sets',quantity:'200',details:'Black'};
 const result=summarizeOrder([row,{...row,details:'Blue',quantity:'100'},{...row,sku:'2301',unit:'pcs',quantity:'500'}]);
 assert.equal(result.quantity,'300 sets + 500 pcs');
 assert.ok(result.complete);
 assert.match(result.brief,/NY6189\+LBK6189\nQuantity: 300 sets[\s\S]+100 sets — Blue/);
});
test('normal form stays unchanged and partial orders are flagged',()=>{
 assert.equal(summarizeOrder([]).brief,'');
 for(const quantity of ['','-2','0','1.5','10000000'])assert.ok(!summarizeOrder([{quantity,sku:'3366',unit:'sets',details:''}]).complete);
});
