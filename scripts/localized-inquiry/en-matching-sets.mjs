import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

// Run after mirrors are built. Source URLs, catalog, quote actions, FAQ and locale links stay intact.
const url = 'https://www.fitcloo.com/products/matching-sets/';
const name = 'Wholesale Activewear Sets';
const title = name + ' | 20 Sets per Style | FITCLO';
const description = 'Shop wholesale yoga and training sets. Unbranded stock starts at 20 sets per style. Mix available colors and sizes, try one sample or ask about private label.';
const css = '<style data-stock-set-intro>' + [
  '#set-intro{isolation:isolate;position:relative;display:flex;align-items:center;min-height:clamp(620px,46vw,750px);padding:120px 0 60px;background:#10100d;color:#f7f6f2}',
  '#set-intro>img,#set-intro:before{position:absolute;inset:76px 0 0;width:100%;height:calc(100% - 76px);object-fit:cover;object-position:50% top;z-index:-2}',
  '#set-intro:before{content:"";z-index:-1;background:linear-gradient(90deg,rgba(7,8,8,.87),rgba(8,9,9,.62) 36%,transparent 67%),linear-gradient(0deg,#0c0d0dcc,transparent 27%)}',
  '#set-intro .wrap{width:min(100%,1320px);margin:auto;padding:0 40px}',
  '#set-intro .eyebrow{display:flex;align-items:center;gap:13px;color:#e4c27a;font-size:13px!important;letter-spacing:.14em;font-weight:700;text-transform:uppercase}',
  '#set-intro .eyebrow:before{content:"";height:1px;width:34px;background:currentColor}',
  '#set-intro h1{color:#f6f6f4;font-size:clamp(50px,5.15vw,76px)!important;line-height:1.04!important;letter-spacing:-.04em!important;font-weight:620!important;margin:24px 0!important}',
  '#set-intro h1 span,#set-intro .minimum strong{color:#e5c276}',
  '#set-intro .minimum{font-size:clamp(18px,1.55vw,22px)!important;line-height:1.55!important;color:#e0e2df;max-width:26em;font-weight:500}',
  '#set-intro .minimum strong{font-weight:700;white-space:nowrap}',
  '#set-intro [data-matching-sets-hero-ctas]{display:flex;align-items:center;gap:16px;margin-top:30px}',
  '#set-intro a{min-height:52px;display:inline-flex;justify-content:center;align-items:center;gap:18px;font-size:17px!important;font-weight:650!important;letter-spacing:0!important;line-height:1.25;text-decoration:none;border-radius:7px;padding:12px 22px;transition:color .18s,background-color .18s}',
  '#set-intro a:first-child{background:#dfbb70;color:#12110f}#set-intro a:first-child:hover{background:#f0cf89}',
  '#set-intro a:last-child{color:#f1f0ec;border:1px solid #ffffff61}#set-intro a:last-child:hover{color:#efce8c;background:#171812}',
  '#set-intro a:focus-visible{outline:2px solid #fff;outline-offset:5px}',
  '#set-intro .sample{margin:22px 0 0;max-width:34em;color:#c2c6c6;font-size:16px!important;line-height:1.55!important;text-wrap:pretty}',
  '#set-intro .sample b{font-weight:600;color:#ebecea}',
  'section[aria-labelledby="matching-sets-sourcing-routes"]{padding:52px 0 58px;background:#101112}',
  'section[aria-labelledby="matching-sets-sourcing-routes"]>div{max-width:1320px}',
  '#matching-sets-sourcing-routes{font-size:clamp(26px,2.5vw,36px)!important;color:#f0f0ef}',
  '#matching-sets-sourcing-routes+div{margin-top:26px;gap:22px}',
  '#matching-sets-sourcing-routes+div article{display:flex;flex-direction:column;align-items:flex-start;padding:22px 24px 0 0;border:0;border-top:1px solid #ffffff32}',
  '#matching-sets-sourcing-routes+div h3{color:#e6c47f;font-size:21px!important;font-weight:650!important}',
  '#matching-sets-sourcing-routes+div p{color:#bfc2c5;line-height:1.6!important;margin:9px 0 16px;font-size:16px!important}',
  '#matching-sets-sourcing-routes+div a{color:#e3e5e5;font-size:16px!important;margin-top:auto;text-decoration-color:#78756e}',
  '#matching-sets-sourcing-routes+div a:hover{color:#e6c47f}',
  '#set-intro~#catalog{scroll-margin-top:70px}',
  '@media(min-width:1024px) and (max-width:1720px){section[aria-labelledby="matching-sets-sourcing-routes"]>div{padding-left:max(40px,calc(108px - max(0px,50vw - 660px)));padding-right:max(40px,calc(234px - max(0px,50vw - 660px)))}}',
  '@media(max-width:1023px){#set-intro .wrap{padding:0 24px}#set-intro{min-height:580px}#set-intro>img{object-position:42% top}#set-intro .minimum,#set-intro .sample{max-width:55vw}#set-intro a{font-size:16px!important;padding:12px 18px;gap:10px}}',
  '@media(max-width:767px){#set-intro{display:block;min-height:0;padding:clamp(228px,58vw,316px) 0 36px;background:#0c0d0d}#set-intro .wrap{padding:0 clamp(18px,5.4vw,30px)}',
  '#set-intro>img{height:clamp(300px,77vw,408px);object-position:76% top}#set-intro:before{height:clamp(300px,77vw,408px);background:linear-gradient(0deg,#0c0d0d 1%,rgba(12,13,13,.9) 27%,transparent 67%),linear-gradient(90deg,#090a0ac2,transparent 85%)}',
  '#set-intro h1{margin:14px 0 16px!important;font-size:clamp(34px,10.65vw,54px)!important;line-height:1.07!important}#set-intro .eyebrow{font-size:11px!important;gap:10px;letter-spacing:.12em}#set-intro .eyebrow:before{width:22px}',
  '#set-intro .minimum{font-size:17px!important;max-width:32em}#set-intro .sample{font-size:15px!important;max-width:34em;margin-top:17px}',
  '#set-intro [data-matching-sets-hero-ctas]{margin-top:21px;gap:10px}#set-intro a{min-height:48px;font-size:clamp(14px,4vw,16px)!important;padding:9px 4px;flex:1;white-space:nowrap}#set-intro a span{display:none}',
  'section[aria-labelledby="matching-sets-sourcing-routes"]{padding:34px 0 40px}#matching-sets-sourcing-routes+div{margin-top:20px;gap:18px}#matching-sets-sourcing-routes+div article{padding:18px 0 0}#matching-sets-sourcing-routes+div p{margin:6px 0 8px}#matching-sets-sourcing-routes+div a{padding:6px 0}}',
].join('')+'</style>';

export function englishSetIntro(html) {
  if (!html.includes('<html lang="en"') || !html.includes('<link rel="canonical" href="'+url+'">') || html.includes('data-stock-set-intro')) return html;
  const hero = html.match(/<section [^>]*>\s*(<img [^>]*matching-sets-hero\.png"[^>]*>)[^]*?<div data-matching-sets-hero-ctas[^>]*>\s*(<a href="https:\/\/api\.whatsapp\.com\/[^"]+" target="_blank" rel="noreferrer") [^]*?href="#catalog"[^]*?<\/section>/);
  if (!hero || !hero[0].includes('<h1 ') || hero[0].includes('</main>') || hero[0].includes('</article>')) throw Error('Review changed English matching sets hero');
  const intro = '<section id="set-intro">'+hero[1]+
    '<div class="wrap"><p class="eyebrow">Ready stock · Yoga &amp; training</p>'+
    '<h1>Wholesale <br><span>Activewear</span> Sets</h1>'+
    '<p class="minimum">Unbranded stock starts at <strong>20 sets per style</strong>. Mix colors and sizes within the same style, subject to availability.</p>'+
    '<div data-matching-sets-hero-ctas><a href="#catalog">Browse sets <span aria-hidden="true">→</span></a>'+
    hero[2]+'>Ask on WhatsApp</a></div>'+
    '<p class="sample"><b>Try one set first.</b> We’ll confirm the sample price and shipping for your style.</p></div></section>';
  let page = html.replace(hero[0],()=>intro).replace('</head>',()=>css+'</head>');
  page = page.replace(/<title>[^<]+<\/title>/,'<title>'+title+'</title>')
    .replace(/(<meta (?:property|name)="(?:og:title|twitter:title)" content=")[^"]+"/g,'$1'+title+'"')
    .replace(/(<meta (?:property|name)="(?:description|og:description|twitter:description)" content=")[^"]+"/g,'$1'+description+'"')
    .replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([^]*?)(<\/script>)/g,(whole,start,data,end)=>{
      if (!data.includes('"CollectionPage"')) return whole;
      const graph=JSON.parse(data);
      for (const row of graph) {
        if(row['@type']==='CollectionPage' && row.url===url) Object.assign(row,{name,description});
        if(row['@type']==='BreadcrumbList') for(const crumb of row.itemListElement) if(crumb.item===url) crumb.name=name;
      }
      return start+JSON.stringify(graph).replaceAll('<','\\u003c')+end;
    })
    .replace('Choose your matching set sourcing route','How would you like to order?')
    .replace('Browse existing matching set styles, then ask us to confirm current colors, sizes and availability for your selected style.','Send your style code, colors and sizes. We’ll check availability and quote your order.')
    .replace('Start with an existing style and ask which logo, label and packaging options are suitable for it.','Add your logo, care labels or branded bags. We quote minimums and lead times by method.')
    .replace('Have a new design or specifications? Share your brief so we can review custom development and sampling.','For custom workout sets, share your sketch or tech pack. We’ll review sampling and quote your design.')
    .replace('Women’s yoga sets and men’s training sets developed as coordinated product capsules.','Browse women’s yoga sets and men’s training sets. Choose a style to request a quote or check available colors and sizes.');
  return page;
}

export function finishEnglishSets(root) {
  const file=join(root,'products/matching-sets/index.html');
  if(!existsSync(file))return;
  const html=readFileSync(file,'utf8');
  const updated=englishSetIntro(html);
  if(updated!==html)writeFileSync(file,updated);
}
