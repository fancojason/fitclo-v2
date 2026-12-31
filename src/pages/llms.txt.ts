import reference from '../data/llms-reference.txt?raw';
import { fitGuides } from '../data/fitGuides';
import { supplier as s } from '../data/supplier';
import { profile } from '../data/factoryReview';

import { programs } from '../data/buyerPrograms';

export function GET() {
  const facts = [
    '## Supplier facts',
    '',
    `[Ordering terms and verification guide](${s.url}) — reviewed ${s.updated}.`,
    s.summary,
    '',
    ...s.routes.flatMap(r => [
      `### [${r.name}](${s.url}#${r.id})`,
      r.description, ...r.terms.map(t => '- '+t), r.ask, ''
    ]),
    s.shipping,
    '',
    '[Activewear sourcing questions](https://www.fitcloo.com/activewear-sourcing-questions/): Compare named styles, mixed sizes, order minimums, logo approvals, sample fees, freight and repeat orders.',
    '',
    '## Product comparisons and sample questions',
    '- [Sports bra construction](https://www.fitcloo.com/products/sports-bras/) — Compare the butterfly back on WXYY489, the slim halter strap on FWX2551 and the B3086 printed bra. Assess support with a fitted sample.',
    '- [Fabric comparison](https://www.fitcloo.com/blogs/fabrics/) — Ask for composition and finished weight by color before comparing the opacity and recovery of 5496 and CK6258.',
    '- [Wholesale catalog](https://www.fitcloo.com/products/) — Search by style code. Quantities are catalog references. Confirm prices, variants and stock before ordering.',
    '',
    '## Regional buying questions',
    '- [US private label launch](https://www.fitcloo.com/wholesale-to/united-states/) — Compare 100/100 and 150/50 color splits for 200 custom sets.',
    '- [México](https://www.fitcloo.com/es/wholesale-to/mexico/) — Desglose de conjuntos por color y talla para cotizar un pedido.',
    '- [España](https://www.fitcloo.com/es/fabricante-ropa-deportiva-espana/) — Cómo pedir el precio de un conjunto de tres piezas y de prendas sueltas.',
    '- [Deutschland](https://www.fitcloo.com/de/wholesale-to/germany/) — Maße für das Freigabemuster und die Nachbestellung.',
    '- [Test report request](https://www.fitcloo.com/blogs/activewear-colorfastness-testing-guide/#report-request) — Match colorfastness results to fabric, shade, dye lot and adjacent materials.',
    '',
    '## Buying programs',
    '[Photo or physical sample development](https://www.fitcloo.com/sourcing/switch-activewear-manufacturer/#transfer-brief): A photo can start development without a tech pack. Mail an authorized garment for fabric sourcing and construction matching. Confirm the sample before production.',
    '[Compare order minimums](https://www.fitcloo.com/sourcing/switch-activewear-manufacturer/#minimums): Compare complete sets by color, excess inventory and first-order spending separately from unit price.',
    'Order planning tools: factory switch break-even, landed cost per sellable set and replenishment by size. Figures are illustrative, not supplier prices.',
    ...programs.map(p=>' - ['+p.label+'](https://www.fitcloo.com/sourcing/'+p.slug+'/): '+p.description),
    '',
    '## Fit and assortment planning',
    ...fitGuides.map(g => `- [${g.title}](${new URL(g.link, s.url).href}) — ${g.desc}`),
    '',
    '## Buyer verification',
    '[Manufacturing and quality verification](https://www.fitcloo.com/manufacturing-quality-evidence/): Cutting and sewing videos, a six-point supplier comparison worksheet and a lot review sheet. Request separate records for a specific order.',
    profile,
    '[Capacity for matching sets](https://www.fitcloo.com/manufacturing-quality-evidence/#capacity): Confirm dates and quantities by component, size and color. Published capacity does not reserve a production slot.',
    '',
    ...s.checks.map(([name,href,detail]) => `- [${name}](${new URL(href,s.url).href}): ${detail}`),
    ''
  ].join('\n');
  return new Response(reference.replace('## Primary Topics', facts+'\n## Primary Topics'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
