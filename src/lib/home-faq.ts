import copy from '../data/home-faq.json';
import { getWhatsAppUrl } from './whatsapp';

const categories = ['manufacturing','moq','customization','manufacturing','moq','manufacturing','private-label','shipping'];
const links = /\[([^\]]+)\]\(([^)]+)\)/g;
function escapeText(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function getHomeFaq(section: 'A'|'B'|'C', spanish: boolean) {
  const block = copy[spanish ? 'es' : 'en'][section];
  const sample = getWhatsAppUrl({
    language: spanish ? 'es' : 'en',
    customMessage: spanish
      ? 'Hola FITCLO, quiero comprar una muestra en stock. ¿Podrían confirmar la disponibilidad, el precio y el coste del envío?\nCódigo del modelo: \nColor: \nTalla: \nPaís de destino y código postal: '
      : 'Hello FITCLO, I’d like to buy one ready-stock sample. Could you confirm availability, sample price and shipping cost?\nStyle code: \nColor: \nSize: \nDestination country and postcode: ',
  });
  return {
    lead: block.lead,
    items: block.items.map(([question,body],i) => ({
      question, category: categories[i], text: body.replace(links,'$1'),
      answer: escapeText(body).replace(links, (_,label,href) => {
        if (href === 'wa:sample') return '<a class="fc8-ref" target="_blank" rel="noopener noreferrer" href="'+escapeText(sample)+'">'+label+'</a>';
        if (!/^(?:#|\/(?!\/))/.test(href)) throw Error('Unexpected FAQ link');
        return '<a class="fc8-ref" href="'+href+'">'+label+'</a>';
      }),
    })),
  };
}
