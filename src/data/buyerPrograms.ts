import { businessFacts as facts } from './businessFacts';
import { setTerms, pilotTerms } from '../lib/set-comparison.mjs';

export const programs = [
  {
    slug: 'switch-activewear-manufacturer',
    label: 'Established brands',
    title: 'Switch Activewear Suppliers | Compare Price & MOQ | Fitclo',
    headline: 'Is your activewear supplier too expensive or asking for too many units?',
    description: 'Compare prices and minimums for a proven yoga set. Start with a photo or mail a sample to Fitclo for fabric matching, construction review and pilot planning.',
    lead: 'Start with one best seller. If your current price is high, ask Fitclo for the same specification at the same volume. If the minimum order forces you to carry slow colors, compare the cost of buying only what you need. A photo is enough to start.',
    quote: 'Compare my price or minimum order',
    field: 'What needs to improve over your current supply?',
    hint: 'For example, a lower price at the same quality or fewer sets per color',
    volume: 'Last three orders, reorder interval and next planned quantity',
    example: 'A phased transfer of 3,000 leggings',
    math: 'Suppose you sell 3,000 black leggings per quarter. Keep 2,700 with your current supplier and request a pilot quote for 300 in one approved color. If the pilot fails inspection, your exposure is limited to that run. Confirm capacity and minimums before allocating the order.',
    gate: 'Release the next share only after comparing the pilot with a retained sample, checking the size split and reviewing returns from the same sales channel.',
    refs: [['/blogs/activewear-reorder-fabric-substitution/','Approve a fabric substitution'],['/activewear-quality-control-inspection/','Plan production checks'],['/products/leggings/','Compare leggings']],
    qa: [
      ['Can Fitclo develop yoga wear from an Instagram photo without a tech pack?', 'Yes. One clear image is enough to start development. Mark the neckline, seams, waistband or other details you want. A photo from another brand can guide a new design for your label. For an exact reproduction, use a design you own or have permission to reproduce. Approve a physical sample to confirm fit, feel and construction.'],
      ['Can I mail my best-selling yoga set to Fitclo for reproduction?', 'Yes. Confirm the shipping address, sample return and whether any destructive testing is allowed before sending it. Fitclo can examine the cut, stitches, lining, trims and finish, source a comparable fabric and develop a sample. Compare stretch, weight, opacity and measurements with your original before approving production.'],
      ['What if my current factory already offers a lower price?', 'Ask for a quote against the same complete set, quantity, packaging and delivery point. If your existing supplier costs less and meets your quality, timing and minimum order needs, keeping that order in place may make more sense. Consider a separate trial only if it solves another problem, such as excess stock in slower colors.'],
      ['Can Fitclo make 50 matching sets per style and color?', setTerms+' '+pilotTerms],
      ['Can Fitclo quote a style we have sold for several years?', 'Yes. Send an image or garment reference and mark which details must stay unchanged. An optional target price range with currency and delivery basis helps us assess fit early. You can omit the supplier name, invoice and confidential pricing.'],
      ['How do we protect the fit customers already know?', 'Record the relaxed waist, front and back rise, inseam and leg opening by size. Agree on how to measure and on acceptable tolerances. Ask for the core size and size extremes, then check them after the same wash and wear routine as your reference.'],
      ['How should we compare a lower unit quote?', 'Ask both factories to quote the same fabric, construction, order split, branding and freight basis. If a new supplier saves $0.60 per piece but transition costs are $900, the illustrative break-even volume is 1,500 pieces before returns or delays.'],
      ['Can we change only the fabric or waistband?', 'Separate the original specification from the proposed change. Request a control sample and a changed sample in the same size. Compare recovery, opacity and waistband movement before approving a revision. '+facts.oem.moq],
      ['What should happen before a repeat order?', 'Keep a signed sample, dated measurement sheet, color standard, approved trim list and packing instructions. Require written approval before any fabric, shade, elastic or label substitution. Ask for a new lot swatch when the dye batch changes.'],
      ['When should we move more volume?', 'Compare actual dispatch dates, defects per inspected unit and fit-related returns against your current supplier. Set pass criteria before ordering. Keep a backup allocation until at least one repeat lot meets those criteria.'],
      ["Can a second supplier lower cost without changing the feel of our leggings?","Start with two quotes. Keep fabric code, fabric weight, recovery, size split and delivery terms fixed in the first. Ask for separate savings from consolidating colors, using common trims or changing packing in the second. Test any material substitute against your retained garment before counting the saving."],
      ["How can we verify consistency across three repeat lots?","Keep one approved control garment. For each lot, log fabric code and dye batch, measure the same sizes before and after washing, and photograph the shade beside the control under consistent light. Record deviations and agree on corrective action before releasing the next lot."],
      ["Can Fitclo develop a collection exclusive to our label?","Send original artwork or a design you have permission to use. Identify exactly what you want reserved, such as a print, a pattern or a color combination. Ask for written agreement on markets, sales channels, duration, volume and repeat orders. A logo on a catalog style does not make the base design exclusive."]
    ]
  },
  {
    slug: 'bulk-activewear-importers',
    label: 'Importers & distributors',
    title: 'Bulk Activewear for Importers & Distributors | Fitclo',
    headline: 'Build a wholesale order you can compare by carton',
    description: 'Prepare a bulk yoga wear RFQ with quantities by SKU, packing ratios, freight terms, shipment dates and repeat-order requirements for your distribution network.',
    lead: 'For a multi-store or distributor order, give Fitclo a purchase plan by style, color, size and destination. Specify whether you receive mixed cartons at one warehouse or need store-ready packs.',
    quote: 'Request an itemized import quote',
    field: 'Destination and packing requirements',
    hint: 'City or port, postcode, freight basis, barcode and carton requirements',
    volume: 'Quantity per SKU and color, number of deliveries and target dates',
    example: 'A 2,400-set distribution order',
    math: 'Two styles × three colors × 400 sets gives six order lines. For each 400-set line, an illustrative S/M/L/XL split of 15/35/30/20% gives 60, 140, 120 and 80 sets. If the approved pack holds 20 sets, the full order needs 120 cartons.',
    gate: 'Confirm packed dimensions and gross weight on a test carton before booking freight. A three-piece jacket set may need a different carton count from a bra and leggings set.',
    refs: [['/blogs/fob-vs-ddp-vs-dap-activewear-imports/','Compare freight terms'],['/products/matching-sets/','Review wholesale sets'],['/blogs/logistics-of-large-scale-import/','Plan a large shipment']],
    qa: [
      ['Can I consolidate multiple styles in one purchase order?', 'Send one line per style and color with its size breakdown. Ask Fitclo to confirm minimums and stock separately for every line. A large total order does not automatically satisfy each style or color minimum.'],
      ['Can I request a quote for several destination countries?', 'Use a separate delivery address and target receipt date per destination. Request the same product specification for each quote, then separate the freight, insurance, destination charges and exclusions. '+facts.shipping],
      ['How do I calculate landed cost per sellable set?', 'Add goods, labels, packing, transport and applicable destination costs without counting included charges twice. Divide by sellable sets received. For example, $24,000 in total costs divided by 2,400 sellable sets gives $10 per set. This example is not a Fitclo price.'],
      ['What should be on a store-ready packing brief?', 'Send the buyer SKU, barcode file, color and size codes, units per inner pack, store allocation, carton marks and maximum carton weight. Approve a scan test and photos of one packed carton before authorizing the run.'],
      ['How do we arrange inspection and shipment documents?', 'Agree on inspection timing, sampling scope and who approves corrective action. Request draft invoice and packing list totals by purchase order. Have your broker confirm the documents and labeling required at destination before printing.'],
      ['Can we split one order into monthly releases?', 'List the volume and required arrival date for each release. Ask for separate confirmation of material reservation, storage, production slots and freight. Compare one consolidated shipment with staggered deliveries before agreeing to the schedule.'],
      ["How do we allocate 1,200 sets across six stores with different sales volumes?","Reserve 120 sets for replenishment. Allocate the remaining 1,080 by each store’s share of comparable sales. A store with 25% would receive 270 sets before size adjustments. Use local size demand, check for past stockouts and reconcile all store totals to the purchase order."],
      ["What can we do to reduce repacking costs at our warehouse?","Compare one bulk carton pack with a store-ready pack using the same order lines. Request separate costs for barcode application, store labels and extra cartons. Subtract the warehouse labor saved and check the change in freight volume before choosing."],
      ["Can we approve one shipment and release inventory in waves?","Give each release a purchase order reference, destination, planned units and latest acceptable receipt date. Ask who holds the remaining stock, how it is identified and when payment and storage charges apply. Confirm a separate packing list and inspection record for each departure."]
    ]
  },
  {
    slug: 'creator-activewear-collections',
    label: 'Instagram & TikTok brands',
    title: 'Yoga Wear for Instagram & TikTok Creator Brands | Fitclo',
    headline: 'Plan your next yoga wear drop from actual sales',
    description: 'Turn Instagram, TikTok Shop or studio sales into a yoga wear order. Compare branded stock with custom development, plan sizes and prepare a replenishment brief.',
    lead: 'Bring your last drop’s paid orders, returns and stockouts by size. Fitclo can compare existing styles with a custom collection. If this is your first launch, start with fit samples and a small, confirmed assortment.',
    quote: 'Discuss a launch or restock',
    field: 'Sales channel and launch goal',
    hint: 'Instagram, TikTok Shop or studio. Include your launch date and top-selling fit.',
    volume: 'Previous units sold, returns by size and next drop quantity',
    example: 'A repeat drop after 800 paid orders',
    math: 'If 800 single-set orders produced 80 returns, 720 sets stayed with customers. For an illustrative target of 900 retained sets, a 20/40/30/10% size mix gives 180 S, 360 M, 270 L and 90 XL. Deduct usable stock before requesting a quote.',
    gate: 'Check which sizes sold out first. A size that vanished on day one can look less popular than it really was. Avoid sizing a production run from follower count alone.',
    refs: [['/activewear-sourcing-questions/#mix-sizes','Compare yoga sets'],['/private-label/','Check branding options'],['/ready-to-ship/','Shortlist stock styles']],
    qa: [
      ['Can I launch a first collection without developing a new pattern?', 'Select an existing fit, approve a plain sample and request a logo test before ordering. '+facts.readyStock.trial+' Confirm any separate minimums for labels and packaging.'],
      ['Can I develop a signature silhouette after a successful drop?', 'Send a photo to start, then confirm measurements and the design changes you want. A deeper waistband or new neckline may require a new pattern. '+setTerms+' '+pilotTerms],
      ['How should I test a Pilates set before filming?', 'Try it in the studio lighting you plan to use. Check coverage in a deep bend, strap movement and the waistband after a session. Compare the filmed sample with the final production color and logo size before publishing product claims.'],
      ['How far ahead should I plan a custom launch?', facts.oem.sampleDevelopment+' '+facts.oem.bulkProduction+' Allow separate time for revisions, photography, freight and receiving. Confirm the warehouse receipt date before announcing a drop.'],
      ['What if a TikTok video sells out one size?', 'Send the exact SKU, color and quantity short by size. Ask what can be released now and what needs production. Compare the cost of a split shipment with waiting for a full size run. Do not promise a restock date until confirmed.'],
      ['How do I brief a supplier without sharing customer data?', 'A summary of units sold, refunds, common fit complaints and sizes still on hand is enough for planning. Remove customer names, addresses, payment details and individual order records.'],
      ["How should a Shopify brand use sales history for a repeat yoga wear order?","Export totals by variant and map each store SKU to a supplier style, color and size. Exclude cancelled orders and separate returned units that can be resold. Compare sales over days the item was actually in stock. Share only the summarized quantities, never customer records."],
      ["Can I sell one collection through Instagram, Shopify and TikTok Shop?","Use one base SKU per style, color and size across channels. If several storefronts draw from one warehouse, count the same physical units only once. Identify channel-specific packaging and separate any inventory reserved for samples, creators or live events."],
      ["How do I move from a proven stock set to an exclusive Pilates collection?","Keep one familiar fit as a reference and test one design change per sample round. Compare the old and new waist, inseam, coverage and size feedback before committing to new colors. Ask for a separate development quote and written scope for any exclusivity before advertising it."]
    ]
  }
];
