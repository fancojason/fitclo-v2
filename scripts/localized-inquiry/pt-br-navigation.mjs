// Legacy pt-BR mirrors inherited an English entry labelled PT. The shared
// selector rejects the unknown code "pt" and leaves a wide native select over
// the mobile menu. Only repair that signature, not the core or L11 templates.
const selector = /(<select\b[^>]*\bdata-language-selector\b[^>]*>)([\s\S]*?)<\/select>/g;
const duplicate = /<option value="[^"]+" selected="">PT<\/option>/;
const labels = new Map([
  ['en','Inglês'],['es','Espanhol'],['de','Alemão'],['nl','Neerlandês'],
  ['pt-br','Português (Brasil)'],['ru','Russo']
]);
const brand = 'Ajustar<span class="text-[#C9A84C]">clo</span>';
const css = `<style data-pt-nav-style>
header[data-pt-nav] select[data-language-selector]{min-width:0;max-width:76px}
header[data-pt-nav] .language-menu__trigger{min-height:44px}
header[data-pt-nav] nav[class*="lg:flex"]>a{white-space:nowrap}
@media(min-width:1024px) and (max-width:1199px){
 header[data-pt-nav] nav[class*="lg:flex"]{column-gap:14px}
 header[data-pt-nav]>div:nth-child(2){padding-inline:20px}
}
</style>`;

function options(part,path,group) {
  if (!group?.get('en') || group.get('pt-br')!==path) throw Error('Missing language mapping for '+path);
  // Preserve a language's home shortcut only when that translation is missing.
  // Label it in both the native fallback and the enhanced menu.
  const home = [];
  const menu = part.replace(selector,(all,start,body)=>{
    if (!duplicate.test(body)) return all;
    const items=[];
    for (const [code,name] of labels) {
      const key = code==='pt-br' ? 'pt-BR' : code;
      const dest = group.get(code);
      const fallback = '/'+code+'/';
      if (!dest && !body.includes('value="'+fallback+'"')) continue;
      if (!dest && !home.includes(key)) home.push(key);
      items.push('<option value="'+(dest || fallback)+'" data-language="'+key+'"'+
        (code==='pt-br'?' selected':'')+'>'+name+(dest?'':' · Início')+'</option>');
    }
    return start+items.join('')+'</select>';
  });
  const homeStyles=home.map(code=>
    'header[data-pt-nav] .language-menu__item[data-language="'+code+'"] .language-menu__item-name::after{content:" · Início"}'
  ).join('');
  return {menu,homeStyles};
}

// Preserve a recognized catalog SKU across an explicit language change.
// Never copy free-form text, identity fields, tracking strings or the full URL.
// Run before language-menu.js reads the option values on DOM ready.
function inquiryLinks(catalog) {
  const codes=JSON.stringify([...catalog.keys()]).replaceAll('<','\\u003c');
  return `<script>
  (() => {
    const sku = new URLSearchParams(location.search).get('style');
    if (!sku || !${codes}.includes(sku)) return;
    const encoded = encodeURIComponent(sku);
    for (const option of document.querySelectorAll('header[data-pt-nav] select[data-language-selector] option[data-language]')) {
      if (!option.value.endsWith('/inquiry/')) continue;
      option.value += option.dataset.language === 'en' ? '#bulk='+encoded : '?style='+encoded+'#inquiry-form';
    }
  })();
  </script>`;
}

export function brazilianNavigation(page,path,group,catalog) {
  if (!path.startsWith('/pt-br/')) return page;
  const header=page.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0];
  let html=page;
  if (header && duplicate.test(header) && header.includes('data-language="pt-BR"')) {
    const {menu,homeStyles}=options(header,path,group);
    const fixed=menu.replace('<header ','<header data-pt-nav ')
      .replace(' Página inicial <span',' Início <span')
      .replace(' Pronto para enviar <span',' Estoque <span')
      .replace(' Marca Própria <span',' Marca própria <span')
      .replace('<span>Obtenha uma cotação</span>','<span>Cotação</span>');
    const style=homeStyles ? css.replace('</style>',homeStyles+'</style>') : css;
    html=page.replace('</head>',style+'</head>')
      .replace(header,()=>fixed+(path==='/pt-br/inquiry/' ? inquiryLinks(catalog) : ''));
  }
  // "Ajustar" is also real Portuguese copy. Only fix the split footer logo.
  return html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi,footer=>
    footer.replace(brand,'FIT<span class="text-[#C9A84C]">CLO</span>'));
}
