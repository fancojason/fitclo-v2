import { aiReferral, attributionForVisit, volumeBands } from '../src/lib/ai-referral.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';

test('only recognized assistants contribute a short label', () => {
  for (const [host,name] of Object.entries({'chatgpt.com':'chatgpt','chat.openai.com':'chatgpt','claude.ai':'claude','gemini.google.com':'gemini','www.perplexity.ai':'perplexity','copilot.microsoft.com':'copilot'})) {
    assert.equal(aiReferral('', 'https://'+host+'/private?q=ignored'),name);
  }
  for (const ref of ['','https://www.google.com/','https://bing.com/','https://chatgpt.com.invalid/','https://www.fitcloo.com/','invalid']) assert.equal(aiReferral('',ref),'');
  assert.equal(aiReferral('ChatGPT.com',''),'chatgpt');
  assert.equal(aiReferral('newsletter','https://claude.ai/'),'');
});

test('external arrivals replace stale sources while internal clicks retain attribution',()=>{
  const site='https://www.fitcloo.com/';
  const first=attributionForVisit(site+'?utm_source=chatgpt.com&utm_campaign=example','');
  assert.equal(first.ai_source,'chatgpt');
  assert.deepEqual(attributionForVisit(site+'inquiry/',site,first),first);
  assert.deepEqual(attributionForVisit(site+'inquiry/','https://fitcloo.com/',first),first);
  const organic=attributionForVisit(site+'products/','https://www.google.com/',first);
  assert.equal(organic.ai_source,'');
  assert.equal(organic.utm_campaign,'');
  assert.equal(organic.landing_page,site+'products/');
  const next=attributionForVisit(site,'https://claude.ai/',organic);
  assert.equal(next.ai_source,'claude');
  assert.equal(attributionForVisit(site+'?utm_source=email',site,next).ai_source,'');
});

test('only comparable quantities are grouped and free text stays out of analytics',()=>{
  assert.deepEqual(volumeBands('500 sets + 5000 pcs'),{sets_range:'500_999',pcs_range:'5000_plus'});
  assert.deepEqual(volumeBands('1000 sets'),{sets_range:'1000_4999'});
  assert.deepEqual(volumeBands('99 pcs'),{pcs_range:'under_100'});
  assert.deepEqual(volumeBands('1000-5000 PCS'),{order_range:'1000_5000'});
  for(const q of [undefined,'0 sets','20 sets + 20 sets','100 pcs email@example.org','quote 500'])assert.deepEqual(volumeBands(q),{});
});
