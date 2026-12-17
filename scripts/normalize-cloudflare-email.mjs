function decodeEmail(hex, withSubject = false) {
  if (hex.length < 4 || hex.length % 2) return null;
  const bytes = Buffer.from(hex, 'hex');
  const address = Buffer.from(bytes.subarray(1).map((byte) => byte ^ bytes[0])).toString('utf8');
  if (withSubject && /^[A-Za-z0-9_.+%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\?subject=[A-Za-z0-9%_.+-]+$/.test(address)) return address;
  return /^[A-Za-z0-9_.+\-]+@[A-Za-z0-9.\-]+$/.test(address) ? address : null;
}

export function normalizeCloudflareEmail(html) {
  return html
    .replace(/<a\b([^>]*\bhref=")\/cdn-cgi\/l\/email-protection#([\da-f]+)("[^>]*>)((?:(?!<\/a>)[\s\S])*?)<span class="__cf_email__" data-cfemail="([\da-f]+)">\[email(?:&#160;|&nbsp;| )protected\]<\/span>/gi,
      (markup, before, hex, after, inside, labelHex) => {
        const link = decodeEmail(hex, true);
        const label = decodeEmail(labelHex);
        if (!link || !label || link.split('?')[0] !== label) return markup;
        return '<a'+before+'mailto:'+link+after+inside+label;
      })
    .replace(/<a\b([^>]*\bhref=")\/cdn-cgi\/l\/email-protection#([\da-f]+)("[^>]*)><span class="__cf_email__" data-cfemail="([\da-f]+)">\[email(?:&#160;|&nbsp;| )protected\]<\/span><\/a>/gi,
      (markup, before, hex, after, labelHex) => {
        const address = decodeEmail(hex);
        return address && decodeEmail(labelHex) === address ? `<a${before}mailto:${address}${after}>${address}</a>` : markup;
      })
    .replace(/<a href="\/cdn-cgi\/l\/email-protection" class="__cf_email__" data-cfemail="([\da-f]+)">\[email(?:&#160;|&nbsp;| )protected\]<\/a>/gi,
      (markup, hex) => decodeEmail(hex) ?? markup);
}
