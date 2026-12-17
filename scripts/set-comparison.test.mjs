import test from 'node:test';
import assert from 'node:assert/strict';
import {compareSets} from '../src/lib/set-comparison.mjs';

test('apply per-color floors before style minimum, keep exceptions out',()=>{
  const quote=split=>compareSets(split,0,0,10,10,0);
  for(const [split,n] of [['50',200],['100,100',200],['150,50',250],['200',200],['70，60，70',300],['200,120',320]]){
    assert.equal(quote(split).after,n);
    assert.equal(quote(split).before,quote(split).needed);
  }
});
test('distinguish savings on the order from the unit price',()=>{
  const q=compareSets('120, 80',500,250,10,11,150);
  assert.equal(q.before,500);
  assert.equal(q.after,220);
  assert.equal(q.delta,243000);
  assert.match(q.result,/more per set.*less to place/);
  assert.equal(compareSets('200',200,100,9.99,10,2).delta,-400);
  assert.equal(compareSets('200',200,100,11,10,200).delta,0);
});
test('reject partial, negative or invalid quotes',()=>{
  for(const split of ['','0','-10','1,','1.2',Array(21).fill(20).join(',')])assert.equal(compareSets(split,0,0,10,10,0),null);
  for(const cost of ['','0','1.127','-10'])assert.equal(compareSets('100',0,0,10,cost,0),null);
});
