import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/submit.js';
import { summarizeOrder } from '../src/lib/quote-lines.mjs';

const base = { name: 'Example', email: 'buyer@example.com', product_type: 'Catalog quote', quantity: '1 piece' };
const style = { sku: 'CLT8445', unit: 'pcs', quantity: '1', details: 'Black XL', sample: true };
const sample = {
  ...base, inquiry_type: 'Sample request', sample_items: 'CLT8445 · 1 piece · Black XL',
  sample_logo: 'none', country: 'United States', postal_code: '02108',
  message: summarizeOrder([style]).brief,
};
async function deliver(data) {
  const before = globalThis.fetch;
  const calls = [], jobs = [];
  globalThis.fetch = async (url, options) => {
    calls.push(JSON.parse(options.body));
    return Response.json({id:'demo', ok:true});
  };
  try {
    const res = await onRequestPost({
      env: { RESEND_API_KEY: 'stub', CRM_WEBHOOK_URL: 'https://crm.example.org', CRM_API_SECRET: 'stub' },
      request: {json: async () => data}, waitUntil: job => jobs.push(job),
    });
    await Promise.all(jobs);
    return { status:res.status, calls };
  } finally { globalThis.fetch = before; }
}
test('one explicit sample carries logo and shipping to sales and CRM without a bulk offer', async () => {
  const {status,calls:[mail,crm]} = await deliver(sample);
  assert.equal(status,200);
  assert.match(mail.subject,/New Sample Inquiry/);
  for (const text of [mail.html,crm.message]) {
    assert.match(text,/CLT8445 · 1 piece · Black XL/);
    assert.match(text,/No logo \(unbranded\)/);
    assert.match(text,/United States/);
    assert.match(text,/02108/);
    assert.doesNotMatch(text,/wholesale|30 pieces|20 pieces|Bulk order branding/i);
  }
  assert.match(mail.html,/CLT8445\.<br>Sample: 1 piece<br>Color \/ size details: Black XL<\/p>/);
});
test('a comparison of sample logo options leaves the buyer’s own notes intact',async () => {
  const {status,calls:[mail,crm]} = await deliver({...sample, sample_logo:'both', country:'Canada', postal_code:'K1A 0B1',
    message:sample.message+'\n\nPlease also check blue.\nCan I choose a different size?'});
  assert.equal(status,200);
  assert.match(mail.html,/shipping cost\?<\/p><p [^>]*>Please also check blue\.<br>Can I choose a different size\?/);
  assert.match(mail.html,/Quote with and without my logo separately/);
  assert.doesNotMatch(mail.html,/wholesale pricing|Branding &amp; Packaging|Branding & Packaging|Bulk order|30 pieces|Logo Placement/i);
  assert.equal(crm.quantity,'1 piece');
  assert.match(crm.message,/K1A 0B1/);
});
test('stock pricing has no empty logo prompts and still supports buyer-written requests',async () => {
  const message = 'Please quote 30 pieces.\nI have my own packaging.';
  const {status,calls:[mail,crm]} = await deliver({...base, page_path:'/inquiry/', inquiry_type:'Ready-stock wholesale',quantity:'30 pieces',message});
  assert.equal(status,200);
  assert.doesNotMatch(mail.html,/Logo Placement|Branding & Packaging|Sample logo|Sample quote|Colors & Sizes|Target Launch|Tech Pack Link/i);
  assert.match(mail.html,/Please quote 30 pieces\.<br>I have my own packaging/);
  assert.equal(crm.message,message);
});
test('stock mail preserves explicit structured preferences and text even if other fields are blank', async () => {
  const {calls:[mail]}=await deliver({...base, page_path:'/inquiry/',inquiry_type:'Ready-stock wholesale',
    colors_sizes:'Black XL', branding_requirements:'Care label', message:'Please quote my requested quantity.'});
  assert.match(mail.html,/Colors & Sizes:<\/strong> Black XL/);
  assert.match(mail.html,/Branding & Packaging:<\/strong> Care label/);
  assert.doesNotMatch(mail.html,/Logo Placement|Reference \/ Tech Pack Link/);
});
test('explicit destination without a postal code is allowed, inconsistent shipping or logo is rejected',async () => {
  for(const change of [{sample_logo:''},{sample_logo:'constructor'},{country:' '},{postal_code:''},{postal_code:'<bad>'},{no_postal_code:'yes'},{sample_items:''}]) {
    const result=await deliver({...sample,...change});
    assert.equal(result.status,400);
    assert.deepEqual(result.calls,[]);
  }
  const {calls:[mail]}=await deliver({...sample, sample_logo:'custom',country:'United Arab Emirates',postal_code:'',no_postal_code:'yes'});
  assert.match(mail.html,/No postal code for this destination/);
  assert.match(mail.html,/Add my logo/);
});
test('a normal single piece stays ordinary, literal HTML and paragraph breaks are preserved as text',async () => {
  const message='Line 1\r\nLine 2\n \nNote <b> & "x"\rLast line';
  const {status,calls:[mail,crm]}=await deliver({...base,message});
  assert.equal(status,200);
  assert.match(mail.html,/Line 1<br>Line 2<\/p><p [^>]*>Note &lt;b&gt; &amp; &quot;x&quot;<br>Last line/);
  assert.doesNotMatch(mail.html,/Sample quote|<b>/);
  assert.equal(crm.message,message);
});
