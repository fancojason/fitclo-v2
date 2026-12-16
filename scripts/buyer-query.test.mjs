import { matchesBuyerQuery as match } from '../src/lib/buyer-query.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
test('mixed orders are discoverable by MOQ, minimum, and style code',()=>{
  const row='split moq Can I split 50 sets across two different styles? TZ4506-3';
  for (const q of ['MOQ','minimum','50 minimums','moq tz4506-3','']) assert.ok(match(row,q));
  assert.ok(match('order minimums','MOQ'));
  assert.ok(!match(row,'DDP'));
});
