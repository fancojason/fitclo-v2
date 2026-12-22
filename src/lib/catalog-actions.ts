import type { CatalogProduct } from '../data/productCatalog';
import { getWhatsAppUrl } from './whatsapp';

// The archived catalogs and the Astro cards use the same terms and action links.
export const catalogCopy = {
  en: {
    trial: "Ready-stock MOQ is 20 sets per style for matching sets or 20 pieces per style for individual garments. Ask us to check the available colors and sizes.",
    quote: 'Quote', request: 'Request a quote for', check: 'Check availability', reference: 'Order reference', pieces: 'pcs', sets: 'sets',
  },
  es: {
    trial: "El pedido mínimo en stock es de 20 conjuntos o 20 prendas individuales por modelo. Confirmamos los colores y las tallas disponibles antes del pedido.",
    quote: 'Cotizar', request: 'Solicitar cotización para', check: 'Consultar disponibilidad', reference: 'Cantidad orientativa', pieces: 'unidades', sets: 'conjuntos',
  },
  de: {
    trial: "Bei Lagerware beträgt die Mindestbestellmenge pro Modell 20 Sets oder 20 Einzelteile. Wir prüfen die verfügbaren Farben und Größen für Ihre Bestellung.",
    quote: 'Angebot', request: 'Angebot anfragen für', check: 'Bestand anfragen', reference: 'Richtwert', pieces: 'Stück', sets: 'Sets',
  },
  nl: {
    trial: "Voor artikelen uit voorraad is de minimale bestelling 20 sets of 20 losse kledingstukken per model. We controleren welke kleuren en maten beschikbaar zijn.",
    quote: 'Offerte', request: 'Offerte aanvragen voor', check: 'Voorraad navragen', reference: 'Richtaantal', pieces: 'stuks', sets: 'sets',
  },
  'pt-br': {
    trial: "O pedido mínimo de pronta entrega é de 20 conjuntos ou 20 peças individuais por modelo. Confirmamos as cores e os tamanhos disponíveis antes do pedido.",
    quote: 'Cotação', request: 'Solicitar cotação para', check: 'Consultar estoque', reference: 'Quantidade de referência', pieces: 'peças', sets: 'conjuntos',
  },
  ru: {
    trial: "Минимальный заказ со склада на одну модель — 20 комплектов или 20 отдельных изделий. Перед заказом мы проверяем наличие нужных цветов и размеров.",
    quote: 'Цена', request: 'Запросить цену на', check: 'Уточните наличие', reference: 'Ориентир', pieces: 'шт.', sets: 'компл.',
  },
};

type CatalogLanguage = keyof typeof catalogCopy;

export function catalogActions(product: CatalogProduct, language: CatalogLanguage = 'en') {
  const { styleCode, name, moq } = product;
  const copy = catalogCopy[language];
  const sku = encodeURIComponent(styleCode);
  const quoteHref = language === 'en' ? '/inquiry/#bulk=' + sku : '/' + language + '/inquiry/?style=' + sku + '#inquiry-form';
  const chatHref = getWhatsAppUrl({
    productCode: styleCode, productName: name, category: product.category,
    language: language === 'pt-br' ? 'pt-BR' : language,
  });
  const units = moq.trim().match(/^(\d+)\s+(pcs|sets)$/i);
  let note = '';
  if (units && units[1] !== '20') {
    const unit = units[2].toLowerCase() === 'sets' ? copy.sets : copy.pieces;
    note = copy.reference + ' · ' + units[1] + ' ' + unit;
  } else if (!units) {
    note = copy.check;
  }
  return { chatHref, quoteHref, note, label: copy.quote, request: copy.request + ' ' + styleCode };
}
