import { businessFacts } from './businessFacts';

type Decision = {
  title: string;
  product: [string, string];
  checks: { question: string; answer: string; request: string }[];
};

export const decisions: Record<string, Decision> = {
  'switch-activewear-manufacturer': {
    title: 'Should we move the next leggings order?',
    product: ['/products/a5796/', 'Inspect the V-seam and capri length on A5796'],
    checks: [
      {
        question: 'When does a cheaper leggings quote cost more after defects?',
        answer: 'Suppose a factory quotes $11.40 instead of $12.00 per pair. At 3,000 pairs, that saves $1,800 before a $900 changeover. If each additional failed pair costs $15 in rework and handling, 60 extra failures use up the remaining $900. That is a two percentage point increase in the failure rate. Compare the same inspection criteria and count only costs your business bears.',
        request: 'Itemize one-time development and recurring costs for the same approved specification. Explain who pays for rework and reinspection.'
      },
      {
        question: 'How can we check a replacement factory against a best seller that customers have worn for years?',
        answer: 'Send Fitclo an unworn control sample you have permission to reproduce, its revision date and a summary of returns by size. Mark the waistband, rise and inseam on a measurement sheet. Compare the pilot in the smallest, best-selling and largest sizes before and after the same wash. A worn garment alone can give a misleading target for stretch or length.',
        request: 'Confirm a pilot size run and a before-and-after wash comparison against our control sample. Flag any proposed fabric or pattern changes.'
      },
      {
        question: 'What capacity evidence should we request before moving 10,000 pairs a quarter?',
        answer: 'Ask for a dated plan tied to your style. For example, a 10,000-pair forecast might need 4,000 pairs in the first release and 3,000 in each of the next two. Request fabric availability, the sewing window, inspection and dispatch dates for each release. Keep the existing supplier on the next release until the pilot passes and the new slot is confirmed in writing. A quarterly forecast does not reserve capacity.',
        request: 'Show material availability and proposed sewing, inspection and dispatch dates by release. Identify any slots still awaiting confirmation.'
      }
    ]
  },
  'bulk-activewear-importers': {
    title: 'Which wholesale offer works for our warehouse?',
    product: ['/products/3366/', 'Review the two components of set 3366'],
    checks: [
      {
        question: 'How do I compare quotes for 500, 2,000 and 5,000 matching yoga sets?',
        answer: 'Give Fitclo the same two styles, two colors per style, size ratios, pack and destination for all three quotes. An even split gives 125, 500 or 1,250 sets per style and color. Ask which lines qualify for custom production and whether a minimum applies to each component. Price the bra and leggings as one complete set. Separate any one-time artwork fee from repeat pricing.',
        request: 'Quote the requested volume tiers separately, with minimums per style, color and component, a complete-set price and repeat-order fees.'
      },
      {
        question: 'Is it worth splitting 2,400 sets into three deliveries?',
        answer: 'Compare one shipment with three releases of 800 sets each. If the split adds $720 in freight and handling, it costs $0.30 more per set across 2,400 sellable sets. If it saves $500 in warehousing, the extra cost is still $220. Check whether staged releases also change payment dates or require paid storage at the factory.',
        request: 'Compare consolidated and staggered freight on the same delivery basis. Separate storage, handling and payment dates by release.'
      },
      {
        question: 'How do incomplete bra and leggings sets affect the real unit price?',
        answer: 'A $24,000 shipment of 2,400 sets appears to cost $10 per set. If 60 sets are missing a matching size or component, only 2,340 can be sold together. The cost rises to $10.26 per sellable set before credits or replacements. Reconcile top and bottom counts by size and color on a test pack before approving carton labels.',
        request: 'Confirm component counts and size pairings on a test carton. Include barcode checks and the process for shortages or replacements.'
      }
    ]
  },
  'creator-activewear-collections': {
    title: 'How much of our next drop can we commit to?',
    product: ['/products/3378/', 'Check the tank and leggings pairing on style 3378'],
    checks: [
      {
        question: 'How can a TikTok Shop brand scale from 500 sold sets toward a 5,000-set season?',
        answer: 'Treat 5,000 as a forecast. Test a plan with 1,000 sets in the first release and two optional releases of 2,000. Before confirming either repeat, review paid sales per in-stock day, returns by size and remaining stock. Ask which fabrics or colors require an upfront commitment even if you cancel a later release. Keep forecast quantities separate from firm orders.',
        request: 'Separate the firm launch order from optional restocks. Identify fabric commitments, cancellation cutoffs and repeat-order minimums.'
      },
      {
        question: 'What can we promise Instagram customers before a launch date?',
        answer: 'Ask for a dated stock check by size, a separate branding schedule and a delivery estimate to your warehouse. Hold back filming samples and replacement stock. For a custom drop, work back from warehouse receipt through transit, inspection, production and sample approval. '+businessFacts.oem.bulkProduction+' Allow additional time for transit and customs before publishing a delivery window.',
        request: 'Confirm quantities by size and separate dates for samples, branding, inspection, dispatch and estimated warehouse arrival.'
      },
      {
        question: 'Should we reorder the size that sold out first during a live sale?',
        answer: 'Compare selling rates while each size was available. If medium sold 120 sets in two days and large sold 180 in six, medium sold 60 per day versus 30 for large. Check whether the live event drove a short spike. Use a comparable non-event period for the base forecast and price the extra live-sale stock separately.',
        request: 'Check repeat availability by size and color. Quote the base restock separately from extra units for a live event.'
      }
    ]
  }
};
