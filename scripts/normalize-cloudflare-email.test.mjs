import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readdirSync, readFileSync } from 'node:fs';
import { normalizeCloudflareEmail } from './normalize-cloudflare-email.mjs';

const address = 'sales@example.com';
const key = 37;

test('localized contact labels preserve Fitclo email addresses', () => {
  const dir = new URL('../src/content/', import.meta.url);
  for (const file of readdirSync(dir).filter(name => name.endsWith('-mirror.json'))) {
    const data = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    JSON.stringify(data, (source, value) => {
      if (typeof value === 'string' && source.includes('@fitcloo.com')) {
        const emails = text => (text.match(/[\w.+-]+@fitcloo\.com/gi) || []).sort();
        assert.deepEqual(emails(value), emails(source), file);
      }
      return value;
    });
  }
});
const token = Buffer.from([key, ...Buffer.from(address).map((n) => n ^ key)]).toString('hex');
const labelKey = 109;
const labelToken = Buffer.from([labelKey, ...Buffer.from(address).map((n) => n ^ labelKey)]).toString('hex');
const span = `<span class="__cf_email__" data-cfemail="${labelToken}">[email&#160;protected]</span>`;
const edge = `<a href="/cdn-cgi/l/email-protection#${token}" class="contact">${span}</a>`;
const source = `<a href="mailto:${address}" class="contact">${address}</a>`;

test('restores the mailto link and plaintext email Cloudflare rewrites', () => {
  assert.equal(normalizeCloudflareEmail(edge), source);
  assert.equal(normalizeCloudflareEmail(`<a href="/cdn-cgi/l/email-protection" class="__cf_email__" data-cfemail="${token}">[email&#160;protected]</a>`), address);
});

test('leaves malformed data and preserves changes to text and link attributes', () => {
  assert.equal(normalizeCloudflareEmail(edge.replaceAll(token, '123')), edge.replaceAll(token, '123'));
  assert.notEqual(normalizeCloudflareEmail(edge.replace('class="contact"', 'class="changed"')), source);
  assert.equal(normalizeCloudflareEmail(`<main>Old MOQ. ${edge}</main>`), `<main>Old MOQ. ${source}</main>`);
});
test('handles a subject and nested icon markup without discarding changes',()=>{
  const mailto = address+'?subject=Activewear%20Sourcing%20Inquiry';
  const code = Buffer.from([key, ...Buffer.from(mailto).map(n => n ^ key)]).toString('hex');
  const nested = '<span><svg></svg></span><span>Sales</span><span>';
  const input = edge.replace(token,code).replace(span,nested+span+'</span>');
  const expected = source.replace('mailto:'+address,'mailto:'+mailto).replace('>'+address+'<','>'+nested+address+'</span><');
  assert.equal(normalizeCloudflareEmail(input),expected);
  assert.notEqual(normalizeCloudflareEmail(input.replace('Sales','Info')),expected);
  assert.equal(normalizeCloudflareEmail(input.replace(labelToken,'ff')),input.replace(labelToken,'ff'));
});
