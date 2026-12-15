import { aiReferral } from '../src/lib/ai-referral.mjs';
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
