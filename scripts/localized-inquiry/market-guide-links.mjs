// These original /blogs/ articles are written in Russian. Their URLs remain
// independently accessible, but they are not English translations. Only the
// localized versions form a reciprocal ru/nl/pt-BR group, with one URL per
// language. Keep every self-canonical and the existing article bodies.
export function alignMarketGuides(html, path, group, paths) {
  const original = group.get('en');
  if (!original?.startsWith('/blogs/') || group.get('ru')!=='/ru'+original) return html;
  const lang = path===original ? 'ru' : path.split('/')[1];
  const archive = {ru:'Блог',nl:'Blog','pt-br':'Blog'}[lang];
  if (!archive) return html;
  let fixed = html.replace(/<link\b[^>]*\bhreflang="([^"]+)"[^>]*>/gi, (tag, code) =>
    path===original || code==='en' || code==='x-default' ? '' : tag);
  if (path===group.get('ru')) return fixed; // Already handled by russianNavigation.
  const codes = ['en','es','de','nl','pt-br','ru'];
  const names = {en:'English',es:'Español',de:'Deutsch',nl:'Nederlands','pt-br':'Português (Brasil)',ru:'Русский'};
  const missing = new Set();
  fixed = fixed.replace(/<header\b[^>]*>[\s\S]*?<\/header>/, header =>
    header.replace(/(<select\b[^>]*\bdata-language-selector[^>]*>)[\s\S]*?<\/select>/g, (_, open) =>
      open + codes.map(code => {
        const tag = code==='pt-br'?'pt-BR':code;
        const destination = code===lang ? path : code==='en' ? null : group.get(code);
        const href = destination || (code==='en' ? '/blogs/' : '/'+code+'/blogs/');
        if (!paths.has(href)) throw Error('Unknown guide destination '+href);
        if (!destination) missing.add(tag);
        return '<option value="'+href+'" data-language="'+tag+'"'+(code===lang?' selected':'')+'>'+
          names[code]+(destination?'':' · '+archive)+'</option>';
      }).join('')+'</select>'));
  // Keep the archive shortcut visible without advertising it as a translation.
  if (missing.size) {
    const labels = [...missing].map(code =>
      'header .language-menu__item[data-language="'+code+'"] .language-menu__item-name::after');
    fixed = fixed.replace('</head>', '<style data-archive-shortcut>'+labels.join(',')+
      '{content:" · '+archive+'"}</style></head>');
  }
  return fixed.replace(/<div data-page-languages\b[^>]*>[\s\S]*?<\/div>/g, footer =>
    footer.replace('href="'+original+'" lang="en" hreflang="en"', 'href="/blogs/" lang="en"')
      .replace('>English</a>', '>English · '+archive+'</a>'));
}
