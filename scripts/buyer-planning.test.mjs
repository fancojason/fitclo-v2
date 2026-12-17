import {plan,tools} from '../src/lib/buyer-planning.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
const [factory,bulk,restock]=Object.keys(tools);
test('changeover costs use integer cents and round up',()=>{
  assert.deepEqual(plan(factory,[12,11.4,900,3000,0]),['1,500 units to break even','At 3,000 units, estimated net savings after changeover and rework: $900.00. Excludes other returns and delays.']);
  assert.match(plan(factory,[10,9.7,1,100,0])[0],/^4 units/);
  assert.match(plan(factory,[10,10,50,100,0])[0],/No unit/);
});
test('extra rework can consume all savings on a factory transfer',()=>{
  const base=[12,11.4,900,3000];
  assert.match(plan(factory,[...base,0.30])[0],/^3,000 units/);
  assert.ok(plan(factory,[...base,0.30])[1].includes('$0.00'));
  assert.ok(plan(factory,[...base,0.31])[1].includes('extra cost after changeover and rework: $30.00'));
  assert.match(plan(factory,[...base,0.60])[0],/No unit/);
  for (const v of [-1,0.001,'']) assert.equal(plan(factory,[...base,v])[0],'Check your inputs');
});
test('landed cost uses sellable units and stock never goes negative',()=>{
  assert.equal(plan(bulk,[20400,2400,1200,2400])[0],'$10.00 per sellable set');
  assert.match(plan(restock,[180,15,36,20])[0],/^139 /);
  assert.match(plan(restock,[12,0,20,0])[0],/^0 /);
});
test('reject missing, negative, fractional quantities and invalid denominators',()=>{
  for(const args of [[1,2,3,0],[1,-1,0,1],['',0,0,100],[10,0,0,1.1]])assert.equal(plan(bulk,args)[0],'Check your inputs');
});
