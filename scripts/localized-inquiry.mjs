// Archived Spanish pages and generated Dutch mirrors meet here after all catalog URLs exist.
// Keep the normal form handler, validation, attribution and /submit endpoint.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { stockStyles } from '../src/data/stockStyleGuides.ts';

const pages = new Set([
  '/es/ready-stock-activewear/', '/es/products/matching-sets/', '/es/inquiry/',
  '/es/contact/', '/es/private-label-activewear/', '/es/oem-activewear-manufacturer/',
  '/nl/ready-stock-activewear/', '/nl/contact/', '/nl/inquiry/',
]);
const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const style = 'TZ9639-2';
const guide = stockStyles[style];
const colorNames = {
  'Black & Grey': ['black-grey', 'Negro y gris', 'Zwart en grijs'],
  'Black & White': ['black-white', 'Negro y blanco', 'Zwart en wit'],
  'Brown & Pink': ['brown-pink', 'Marrón y rosa', 'Bruin en roze'],
  'Brown & Blue': ['brown-blue', 'Marrón y azul', 'Bruin en blauw'],
  'Navy & Sky Blue': ['navy-sky', 'Azul marino y celeste', 'Marineblauw en lichtblauw'],
};
export const choices = guide.colors.map(([name, fill]) => {
  if (!colorNames[name]) throw Error('Missing localized color for '+style+' '+name);
  const [key, es, nl] = colorNames[name];
  return {key, es, nl, fill};
});

function stockPicker(html, category) {
  const select = `<select class="lq-color" aria-label="Color de TZ9639-2 para la consulta">
    <option value="">Color</option>${choices.map(c=>`<option value="${c.key}">${c.es}</option>`).join('')}
  </select>`;
  const updated = html.replace(/<article\b[^>]*data-wa-product-code="TZ9639-2"[^>]*>[\s\S]*?<\/article>/, card=>{
    if (category) {
      return card.replace('Conjunto de camiseta sin mangas con bolero en capas y pantalones anchos (EN)', 'Conjunto de 3 piezas con bolero (EN)')
        .replace(/(<button\b[^>]*data-copy-style-code="TZ9639-2"[^>]*>[\s\S]*?<\/button>)/, '$1'+select);
    }
    // The quick view clones the template. Both entry points use the same choice.
    return card.replace('<h3><a href="/products/tz9639-2/">Conjuntos deportivos</a>', '<h3><a href="/products/tz9639-2/" hreflang="en">Conjunto de 3 piezas con bolero (EN)</a>')
      .replaceAll('Modelo de conjuntos deportivos del programa de stock disponible. Consulta colores, tallas, muestras y opciones de personalización.</p>',
        'Bolero, top halter y pantalón ancho. Tallas S a XL. Consulta la disponibilidad por color y talla.</p><label class="lq-stock-color">Color de referencia'+select+'</label>');
  });
  if (!updated.includes('class="lq-color"')) throw Error('Missing Spanish color picker for '+style);
  return updated;
}

function styleField(es, options) {
  return `<div class="lq-model"><label for="lq-code">${es?'Referencia del modelo':'Modelnummer'} <span>${es?'(opcional)':'(optioneel)'}</span></label>
    <div><input id="lq-code" placeholder="${es?'Ej.':'Bijv.'} TZ9639-2" list="lq-styles" maxlength="60" autocomplete="off" spellcheck="false">
    <button type="button" data-lq-clear hidden aria-label="${es?'Quitar modelo':'Model verwijderen'}">×</button></div>
    <datalist id="lq-styles">${options}</datalist>
    <small data-lq-unknown hidden>${es?'No encontramos esta referencia. Compruébala o déjala como nota.':'Dit model herkennen we niet. Controleer het nummer of laat het als opmerking staan.'}</small>
  </div>`;
}

function terms(es) {
  const line = (kind, label) => `<div class="lq-line" data-lq-line="${kind}"${kind==='extra'?' hidden':''}>
    <label for="lq-${kind}">${label}</label><div>
      <input id="lq-${kind}" type="text" inputmode="numeric" autocomplete="off" pattern="[1-9][0-9]{0,7}" maxlength="8" placeholder="${es?'Cantidad':'Aantal'}">
      <select aria-label="${es?'Unidad':'Eenheid'} · ${label}">
        <option value="">${es?'Unidad':'Eenheid'}</option><option value="sets">${es?'Conjuntos':'Sets'}</option><option value="pcs">${es?'Prendas':'Stuks'}</option>
      </select></div></div>`;
  return `<div class="lq-terms">
    <div class="lq-lines">${line('primary',es?'Cantidad estimada (opcional)':'Gewenst aantal (optioneel)')}${es?'':line('extra','Met eigen merk (optioneel)')}</div>
    <p data-lq-policy aria-live="polite">${es?'Sin personalizar, 20 conjuntos o 20 prendas por modelo. Puedes combinar colores y tallas según disponibilidad.':'Zonder personalisatie vanaf 20 sets of 20 stuks per model. Voor uw eigen merk bevestigen we het minimum en de levertijd per techniek.'}</p>
    <div data-lq-fit="${style}" hidden>
      <fieldset><legend>${es?'Colores de interés':'Gewenste kleuren'}</legend>
        <div>${choices.map(c=>`<label><input type="checkbox" data-lq-swatch="${c.key}" value="${es?c.es:c.nl}"><span><i aria-hidden="true" style="background:${c.fill}"></i>${es?c.es:c.nl}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset><legend>${es?'Tallas':'Maten'}</legend><div>${guide.sizes.map(size=>`<label><input type="checkbox" data-lq-size value="${size}"><span>${size}</span></label>`).join('')}</div></fieldset>
      <p>${es?'Puedes elegir varias opciones. Confirmaremos el stock de cada combinación.':'U kunt meerdere opties kiezen. We controleren de voorraad per kleur en maat.'}</p>
    </div>
  </div>`;
}

function inquiryPage(html, es, options) {
  const heading = es ? 'Cotiza tu pedido de ropa deportiva' : 'Vraag een offerte voor sportkleding aan';
  const intro = es ? 'Consulta precios al por mayor y disponibilidad por modelo, color y talla. Para tu logo o un diseño propio, te confirmaremos el mínimo y el plazo por separado.'
    : 'Vraag de voorraad en de groothandelsprijs per model op. Kies ‘Beide vergelijken’ als u ook de prijs met uw eigen merk wilt weten.';
  const pick = es ? '¿Qué necesitas?' : 'Waarvoor wilt u een offerte?';
  const nlSelect = `<label class="lq-interest">${pick} *
    <select name="inquiry_type" required>
      <option value="Ready-stock wholesale">Uit voorraad</option>
      <option value="Private label">Private label</option>
      <option value="Ready stock + private label">Beide vergelijken</option>
      <option value="OEM/ODM">Eigen ontwerp (OEM/ODM)</option>
    </select></label>`;
  const question = es ? 'Cuéntanos qué necesitas' : 'Wat wilt u nog meegeven?';
  return html.replace(/(<h1\b[^>]*>)[\s\S]*?<\/h1>/, '$1'+heading+'</h1>')
    .replace(/(<\/h1>\s*(?:<a[^>]*>[^<]*<\/a>\s*)?<p\b[^>]*>)[\s\S]*?<\/p>/, '$1'+intro+'</p>')
    .replace('enviar un mensaje','Solicitar cotización').replace('enviar mensaje','Enviar solicitud')
    .replace('Nos comunicaremos con usted dentro de 24 horas.', 'Te responderemos en un plazo de 24 horas.')
    .replace('Chatea en whatsapp','Chatea por WhatsApp').replace('enviar un correo electrónico','Enviar un correo electrónico')
    .replace(/(<form\b[^>]*id="inquiry-form"[^>]*>)([\s\S]*?)(<\/form>)/, (_, start, body, end) => {
      body = body.replace(/<fieldset\b[^>]*>[\s\S]*?<\/fieldset>/, original=>{
        const interest = es ? original.replace('estoy buscando *', pick+' *').replace('Listo para enviar (RTS)','Al por mayor en stock')
          .replace('Ropa deportiva personalizada','Marca propia u OEM') : nlSelect;
        return interest + terms(es);
      });
      return start.replace('<form ', '<form data-lq-form="quote" ') + styleField(es, options) + body
        .replace(/(<input\b[^>]*name="page_url"[^>]*value=")[^"]+/, '$1https://www.fitcloo.com/'+(es?'es':'nl')+'/inquiry/')
        .replace(/(<label\b[^>]*for="message"[^>]*>)[^<]+/, '$1'+question+' *')
        .replace(/(<textarea\b[^>]*id="message"[^>]*placeholder=")[^"]+/, '$1'+(es?'Indica colores, tallas, destino o requisitos de personalización.':'Bijv. kleuren, maten, bestemming en eventuele wensen voor uw logo of verpakking.'))
        + end;
    });
}

export function localizedInquiry(root, catalog) {
  const emit = ext => {
    const file = readFileSync(new URL('./localized-inquiry/client.'+ext, import.meta.url));
    const id = createHash('sha256').update(file).digest('hex').slice(0,12);
    const path = ext+'/localized-inquiry-'+id+'.'+ext;
    writeFileSync(join(root, path), file);
    return '/'+path;
  };
  const css = emit('css'), js = emit('js');
  const options = catalog.map(p=>`<option value="${esc(p.styleCode)}" data-unit="${/sets/i.test(p.moq)?'sets':/pcs/i.test(p.moq)?'pcs':''}"></option>`).join('');
  return (html, path) => {
    if (!pages.has(path)) return html;
    const es = path.startsWith('/es/');
    if (path.endsWith('/inquiry/')) {
      html = inquiryPage(html, es, options);
    } else if (path === '/nl/contact/') {
      html = html.replace(/<form\b([^>]*id="inquiry-form"[^>]*)>/,'<form data-lq-form="contact"$1>')
        .replace(/<label data-lq-amount[^>]*>[\s\S]*?<\/label>/,()=>styleField(false,options)+terms(false));
    } else if (path === '/nl/ready-stock-activewear/') {
      html = html.replace('<a class="quote-float" href="/nl/inquiry/">','<a class="quote-float" href="/nl/contact/#inquiry">');
    } else if (path === '/es/products/matching-sets/') {
      html = stockPicker(html,true)
        .replace('Conjuntos de yoga para mujeres y conjuntos de entrenamiento para hombres desarrollados como cápsulas de productos coordinados.',
          'Compra conjuntos de yoga y entrenamiento al por mayor. Desde 20 conjuntos sin personalizar por modelo, con colores y tallas combinables según el stock. Consulta aparte el mínimo para tu marca.')
        .replace(/(<\/h1>\s*<p[^>]*>[\s\S]*?<\/p>)/, '$1<a class="lq-catalog" href="#catalog">Ver conjuntos ↓</a>');
    } else if (path === '/es/ready-stock-activewear/') {
      html = stockPicker(html,false).replace(/(<nav aria-label="Ayuda para el pedido"[^>]*>)/,'$1<a href="/es/products/matching-sets/#catalog">Ver conjuntos →</a>');
    } else {
      // A factory default must not read as the customer's fabric or logo choice.
      html = html.replace(/(<select\b[^>]*name="(?:material|logo_placement)"[^>]*>)/g,
        '$1<option selected value="">Por confirmar</option>');
      if (html.split('selected value="">Por confirmar').length!==3) throw Error('Missing fabric or placement at '+path);
    }
    if ((path.endsWith('/inquiry/') || path==='/nl/contact/') && (!html.includes('id="lq-code"') || !html.includes('id="lq-primary"')))
      throw Error('Missing localized quote controls at '+path);
    const script = path==='/nl/ready-stock-activewear/' ? '' : `<script defer src="${js}"></script>`;
    const styles = es && !path.endsWith('/inquiry/') && !html.includes('class="lq-color"') ? '' : `<link rel="stylesheet" href="${css}">`;
    return html.replace('</head>',styles+script+'</head>');
  };
}
