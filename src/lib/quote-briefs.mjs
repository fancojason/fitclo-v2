// Only site-authored, non-personal defaults are available from a link.
export const briefs = [
  ['united-states', 'United States', 'Include your ZIP code, set or piece count, colors, sizes and logo placement.'],
  ['germany', 'Germany', 'Include your postcode, garment measurements in cm, sample size and target quantity.'],
  ['mexico', 'Mexico', 'Include city, postal code, sizes by color and whether you want a logo.'],
  ['spain', 'Spain', 'Include your postcode, studio styles, quantities and sample requirements.'],
  ['color-test', '', 'Include the style, fabric or shade, intended wash conditions and test evidence you need.'],
  ['branding', '', 'Include styles, quantities, logo dimensions, labels, packaging and delivery country.'],
].map(([key,country,hint]) => ({key,country,hint}));

export function briefForLink(hash, referrer, origin) {
  if (hash.startsWith('#brief-')) return briefs.find(b => hash === '#brief-'+b.key);
  if (hash.startsWith('#bulk=')) {
    try {
      const from = new URL(referrer);
      if (from.origin === origin) return briefs.find(b => b.country && from.pathname === '/wholesale-to/'+b.key+'/');
    } catch { /* Some browsers omit the referring page. */ }
  }
}
