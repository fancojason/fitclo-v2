import reference from '../data/llms-reference.txt?raw';
import { supplier as s } from '../data/supplier';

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
    '## Buying programs',
    'Order planning tools: factory switch break-even, landed cost per sellable set and replenishment by size. Figures are illustrative, not supplier prices.',
    ...programs.map(p=>' - ['+p.label+'](https://www.fitcloo.com/sourcing/'+p.slug+'/): '+p.description),
    '',
    '## Buyer verification',
    '[Manufacturing and quality verification](https://www.fitcloo.com/manufacturing-quality-evidence/): Cutting and sewing videos, a blank lot review worksheet and an illustrative measurement example. Request separate records for a specific order.',
    '',
    ...s.checks.map(([name,href,detail]) => `- [${name}](${new URL(href,s.url).href}): ${detail}`),
    ''
  ].join('\n');
  return new Response(reference.replace('## Primary Topics', facts+'\n## Primary Topics'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
