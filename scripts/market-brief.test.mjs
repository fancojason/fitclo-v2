import test from 'node:test';
import assert from 'node:assert/strict';
import {briefs,briefForLink} from '../src/lib/quote-briefs.mjs';
const origin='https://www.fitcloo.com';
test('approved brief ids work directly and preserve market on catalog selections',()=>{
  for(const b of briefs) {
    assert.equal(briefForLink('#brief-'+b.key,'',origin),b);
    if(b.country) assert.equal(briefForLink('#bulk=TZ4510-14',origin+'/wholesale-to/'+b.key+'/',origin),b);
  }
});
test('external referrals and user-controlled fragments cannot populate a brief',()=>{
  for(const hash of ['#brief-unknown','#brief-constructor','#brief-__proto__','#brief-<b>','#bulk','#bulk=3335'])
    assert.equal(briefForLink(hash,'https://example.invalid/wholesale-to/spain/',origin),undefined);
  assert.equal(briefForLink('#bulk=3335','','https://www.fitcloo.com'),undefined);
});
