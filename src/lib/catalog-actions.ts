import type { CatalogProduct } from '../data/productCatalog';
import { getWhatsAppUrl } from './whatsapp';

// The archived catalogs and the Astro cards use the same terms and action links.
export const catalogCopy = {
  en: {
    trial: 'Trial orders for selected ready-stock styles can start at 20 pcs per style once stock is confirmed. A typical trial is 50 pcs per style. Matching sets count as complete sets. We welcome bulk and private label orders.',
    quote: 'Quote', request: 'Request a quote for', check: 'Check availability', reference: 'Order reference', pieces: 'pcs', sets: 'sets',
  },
  es: {
    trial: 'Algunos modelos en stock admiten pedidos de prueba desde 20 unidades por modelo, previa confirmación de existencias. La referencia habitual es de 50 unidades por modelo. Los conjuntos se cuentan completos. Aceptamos pedidos por volumen y de marca privada.',
    quote: 'Cotizar', request: 'Solicitar cotización para', check: 'Consultar disponibilidad', reference: 'Cantidad orientativa', pieces: 'unidades', sets: 'conjuntos',
  },
  de: {
    trial: 'Für ausgewählte Lagermodelle sind nach Bestandsprüfung Testbestellungen ab 20 Stück pro Modell möglich. Üblich sind 50 Stück pro Modell. Sets zählen als komplette Sets. Wir nehmen auch Großaufträge und Anfragen für Eigenmarken an.',
    quote: 'Angebot', request: 'Angebot anfragen für', check: 'Bestand anfragen', reference: 'Richtwert', pieces: 'Stück', sets: 'Sets',
  },
  nl: {
    trial: 'Na voorraadcontrole kunt u voor bepaalde voorraadmodellen vanaf 20 stuks per model bestellen. Een proeforder bedraagt doorgaans 50 stuks per model. Sets tellen als complete sets. Ook grote orders en private label zijn welkom.',
    quote: 'Offerte', request: 'Offerte aanvragen voor', check: 'Voorraad navragen', reference: 'Richtaantal', pieces: 'stuks', sets: 'sets',
  },
  'pt-br': {
    trial: 'Alguns modelos à pronta entrega aceitam pedidos de teste a partir de 20 peças por modelo, mediante confirmação de estoque. A referência usual é de 50 peças por modelo. Os conjuntos são contados por conjunto completo. Aceitamos pedidos em volume e de marca própria.',
    quote: 'Cotação', request: 'Solicitar cotação para', check: 'Consultar estoque', reference: 'Quantidade de referência', pieces: 'peças', sets: 'conjuntos',
  },
  ru: {
    trial: 'Для отдельных моделей после подтверждения наличия возможен пробный заказ от 20 штук на модель. Обычный ориентир — 50 штук на модель. Комплекты считаются целиком. Принимаем крупные заказы и заказы под вашей маркой.',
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
  if (units && units[1] !== '50') {
    const unit = units[2].toLowerCase() === 'sets' ? copy.sets : copy.pieces;
    note = copy.reference + ' · ' + units[1] + ' ' + unit;
  } else if (!units) {
    note = copy.check;
  }
  return { chatHref, quoteHref, note, label: copy.quote, request: copy.request + ' ' + styleCode };
}
