const providers = new Map([
  ['chatgpt.com', 'chatgpt'], ['chat.openai.com', 'chatgpt'],
  ['claude.ai', 'claude'], ['gemini.google.com', 'gemini'],
  ['copilot.microsoft.com', 'copilot'], ['perplexity.ai', 'perplexity']
]);

// Explicit campaign attribution takes priority over a potentially older referrer.
export function aiReferral(source = '', referrer = '') {
  if (source) {
    const name = String(source).trim().toLowerCase().replace(/^www\./, '');
    return providers.get(name) || ([...providers.values()].includes(name) ? name : '');
  }
  try {
    const url = new URL(referrer);
    return url.protocol === 'https:' ? providers.get(url.hostname.replace(/^www\./, '')) || '' : '';
  } catch {
    return '';
  }
}

// A second outside visit in the same tab must not inherit the prior AI campaign.
export function attributionForVisit(href, referrer, stored = {}) {
  const url = new URL(href);
  const keys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'];
  const campaign = Object.fromEntries(keys.map(k=>[k,url.searchParams.get(k) || '']));
  let external = false;
  try {
    const ref = new URL(referrer);
    const site = host => ['fitcloo.com','www.fitcloo.com'].includes(host);
    external = ref.origin !== url.origin && !(site(ref.hostname) && site(url.hostname));
  } catch { /* No referrer available. */ }
  const fresh = !stored.landing_page || external || keys.some(k=>campaign[k]);
  return {
    ai_source: fresh ? aiReferral(campaign.utm_source,referrer) : aiReferral(stored.ai_source),
    landing_page: fresh ? href : stored.landing_page,
    referrer: fresh ? referrer : stored.referrer || '',
    ...Object.fromEntries(keys.map(k=>[k,fresh ? campaign[k] : stored[k] || '']))
  };
}

// Only send fixed categories for known form formats. Never forward free text.
const ranges = new Map([
  ['20-49 units, selected ready-stock styles','20_49'],['50-99 units','50_99'],
  ['100-300 PCS','100_300'],['300-1000 PCS','300_1000'],
  ['1000-5000 PCS','1000_5000'],['5000+ PCS','5000_plus']
]);
export function volumeBands(quantity) {
  const value = String(quantity ?? '').trim();
  if (ranges.has(value)) return {order_range:ranges.get(value)};
  if (!/^[1-9]\d{0,8} (?:pcs|sets(?: \+ [1-9]\d{0,8} pcs)?)$/.test(value)) return {};
  const bands = {};
  for (const part of value.split(' + ')) {
    const [n,unit] = part.split(' ');
    bands[unit+'_range'] = +n>=5000 ? '5000_plus' : +n>=1000 ? '1000_4999' :
      +n>=500 ? '500_999' : +n>=100 ? '100_499' : 'under_100';
  }
  return bands;
}
