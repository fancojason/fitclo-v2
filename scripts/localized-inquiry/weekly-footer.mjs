// Keep verified destinations and short footers. Only repair the legacy dead
// controls. The rendered language can differ from the URL's prefix.
const copy = {
  en: {
    root:'', stock:'/ready-to-ship/', range:'In stock', contact:'Contact',
    title:'Get this week’s new styles', hint:'Ask for photos, wholesale prices and available colors.',
    added:'Your request is in the message box. Review it before sending.',
    full:'Your message is full. Make room for the new styles request.'
  },
  de: {
    root:'/de', range:'Lagerware', contact:'Kontakt',
    title:'Neuheiten anfragen', hint:'Fotos, Großhandelspreise und verfügbare Farben dieser Woche.',
    message:'Bitte senden Sie mir die neuen Modelle dieser Woche mit Fotos, Großhandelspreisen und verfügbaren Farben und Größen. Wann ist der Versand möglich?',
    added:'Die Anfrage steht im Nachrichtenfeld. Bitte prüfen Sie den Text vor dem Senden.',
    full:'Ihre Nachricht ist zu lang. Bitte kürzen Sie den Text vor dem Hinzufügen.'
  },
  'pt-br': {
    root:'/pt-br', range:'Pronta entrega', contact:'Contato',
    title:'Pedir as novidades da semana', hint:'Veja fotos, preços de atacado e cores disponíveis.',
    message:'Gostaria de receber fotos dos lançamentos desta semana, preços de atacado, cores e tamanhos disponíveis e prazos de envio.',
    added:'O pedido foi adicionado à mensagem. Revise o texto antes de enviar.',
    full:'Não há espaço na mensagem. Encurte o texto para incluir este pedido.'
  },
  ru: {
    root:'/ru', range:'В наличии', contact:'Контакты',
    title:'Запросить новинки недели', hint:'Получите фото, оптовые цены и список доступных цветов.',
    message:'Пришлите, пожалуйста, фото новинок этой недели и оптовые цены. Какие цвета и размеры есть на складе и когда возможна отгрузка?',
    added:'Запрос добавлен в сообщение. Проверьте текст перед отправкой.',
    full:'Недостаточно места в сообщении. Сократите текст, чтобы добавить запрос.'
  }
};

export function weeklyFooter(html,path,paths,assets) {
  const lang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1].toLowerCase();
  const t = copy[lang];
  if (!t) return html;
  const form = t.root+'/inquiry/';
  const range = t.stock || t.root+'/ready-stock-activewear/';
  const contact = t.root+'/contact/';
  const next = html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, footer => {
    if (!footer.includes('bg-[#06060a]') || footer.includes('<form') || !footer.includes('type="email"')) return footer;
    const cta = '<div class="fc-weekly" id="weekly-styles"><a data-fitclo-weekly href="'+form+'?request=weekly#new-arrivals">'+
      '<span>'+t.title+'</span><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a><p>'+t.hint+'</p></div>';
    let updated = footer.replace(/<div class="max-w-xs relative group">\s*<input\b[^>]*type="email"[^>]*>\s*<button\b(?![^>]*(?:onclick|type="submit"|formaction))[^>]*>[\s\S]*?<\/button>\s*<\/div>/,()=>cta);
    if(updated===footer) return footer;
    for(const route of [form,range,contact]) if(!paths.has(route)) throw Error('Missing footer destination '+route);
    return updated.replace('<footer ','<footer data-fc-links data-weekly-links ')
      .replace(/<a\b[^>]*\shref="#"[^>]*>\s*LinkedIn\s*<\/a>/i,'<a class="fc-shortcut" href="'+range+'">'+t.range+'</a>')
      .replace(/<a\b[^>]*\shref="#"[^>]*>\s*(?:Instagram|Инстаграм)\s*<\/a>/i,'<a class="fc-shortcut" href="'+contact+'">'+t.contact+'</a>');
  });
  if(next===html) return html;
  let output=next.replace('</head>','<link rel="stylesheet" href="'+assets.css+'"><link rel="stylesheet" href="'+assets.layout+'"></head>');
  if(path!==form) return output;
  if (!output.includes('id="new-arrivals"'))
    output=output.replace(/<h2 class="text-\[27px\]/,'<h2 id="new-arrivals" class="text-[27px]');
  if (!output.includes('id="new-arrivals"') || !output.includes('id="message"') || (!t.message && !output.includes('data-weekly=')))
    throw Error('Check inquiry layout '+path);
  const tag='<script defer src="'+assets.client+'" data-request="'+(t.message||'')+'" data-added="'+t.added+'" data-full="'+t.full+'"></script>';
  return output.replace('</head>',tag+'</head>');
}
