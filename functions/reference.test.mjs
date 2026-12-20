import test from 'node:test';
import assert from 'node:assert/strict';
import {onRequestPost} from './submit.js';
import {onRequest} from './api/crm/[[path]].js';

async function send(t, mode = 'inbox') {
  const logs = [], tasks = [], inbox = new Map();
  const env = {
    RESEND_API_KEY: 'test', CRM_WEBHOOK_URL: 'https://example.invalid',
    CRM_API_SECRET: 'test', FITCLO_CRM_API_SECRET: 'test',
    CRM_INBOX: {get: k=>inbox.get(k), put:(k,v)=>inbox.set(k,v)}
  };
  let email;
  const silent = x=>logs.push(String(x));
  t.mock.method(console, 'log',silent);
  t.mock.method(console, 'error',silent);
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    if (String(url) === 'https://api.resend.com/emails') {
      email = JSON.parse(init.body);
      return mode === 'rejected'
        ? Response.json({error:'redacted@example.invalid'}, {status:503})
        : Response.json({id:'test-mail-id'});
    }
    assert.equal(String(url),'https://example.invalid/api/crm/leads/website');
    if (mode === 'negative') return Response.json({ok:false});
    if (mode === 'ambiguous') return new Response(null,{status:204});
    return onRequest({request:new Request(url, init),env});
  });
  const request = new Request('https://example.invalid/submit',{method:'POST',body:JSON.stringify({
    reference:'untrusted',name:'Test',email:'redacted@example.invalid',country:'Mexico',
    product_type:'Catalog quote',product_code:'TZ4510-14',quantity:'50 sets',message:'Quote request'
  })});
  const response = await onRequestPost({env,request,waitUntil:q=>tasks.push(q)});
  await Promise.all(tasks);
  assert.doesNotMatch(logs.join(' '),/redacted@|untrusted/);
  return {status:response.status,body:await response.json(),email,logs:logs.join(' '),
    payload:JSON.parse(inbox.get('inbox') || '{"items":[]}').items[0]?.payload};
}

test('one new reference reaches buyer, sales, log and CRM inbox', async t=>{
  const {body,email,payload,logs}=await send(t);
  assert.match(body.reference,/^FC-[A-F0-9]{12}$/);
  assert.ok(email.subject.includes(body.reference) && email.html.includes(body.reference));
  assert.equal(payload.reference,body.reference);
  assert.equal(payload.inquiryId,body.id);
  assert.equal(payload.country,'Mexico');
  assert.equal(payload.quantity,'50 sets');
  assert.match(logs,/"acknowledged":true/);
});
test('CRM negative receipt is recorded even with HTTP 200',async t=>{
  const {logs,body}=await send(t,'negative');
  assert.equal(body.success,true);
  assert.match(logs,/crm_sync_failed/);
  assert.doesNotMatch(logs,/crm_sync_accepted/);
});
test('HTTP 204 alone does not claim inbox storage',async t=>{
  assert.match((await send(t,'ambiguous')).logs,/"acknowledged":false/);
});
test('mail rejection produces no buyer receipt and no CRM record',async t=>{
  const {status,body,payload}=await send(t,'rejected');
  assert.equal(status,502);
  assert.equal(body.reference,undefined);
  assert.equal(payload,undefined);
});
