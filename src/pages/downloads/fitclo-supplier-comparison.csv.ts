import { review } from '../../data/factoryReview';

export function GET() {
  const headings = ['Review area', 'Question', 'Evidence to request', 'Reason to pause',
    'Current supplier evidence and date', 'Fitclo evidence and date', 'Other supplier evidence and date',
    'Decision (verified / pending / hold)', 'Owner', 'Review date', 'Reference'];
  const rows = review.map(x => [x.name, x.ask, x.evidence, x.hold, '', '', '', '', '', '', 'https://www.fitcloo.com'+x.link]);
  const csv = [headings,...rows].map(row=>row.map(cell=>'"'+cell.replaceAll('"','""')+'"').join(',')).join('\r\n');
  return new Response('\uFEFF'+csv+'\r\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
