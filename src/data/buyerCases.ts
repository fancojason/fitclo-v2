import { productCatalog } from './productCatalog';
import { productDetailLinks } from './productDetailLinks';

import { businessFacts as terms } from './businessFacts';

export const questions = [
  ['mix-sizes','Stock','Can I mix bra and legging sizes in a 50-set wholesale order?',
   'Fitclo lists 50 complete sets per style for 3366 and 3378. A set count alone does not confirm mixed sizing. For 3366, send the bra and legging sizes as pairs. For 3378, specify tank and legging sizes. Confirm the available pairings and colors before paying.',
   'Please check 10 S/S, 25 M/M and 15 M/L sets in one color. Which combinations can you supply, and can you hold them during sample approval?', ['3366','3378']],
  ['sample-logo','Branding','Can I sample a sports bra before adding my own logo?',
   'Request a plain fit sample first. Compare the wrap-front halter on Y4100 with the contrast-bound V-neck on sm2606-bra. After fit approval, ask Fitclo to test your logo at the requested width on the actual fabric. The sample fee, logo minimum and production time depend on the selected style.',
   'Please quote a plain fit sample and a separate logo sample. Confirm cup construction, available sizes and whether the logo stretches without cracking.', ['Y4100','sm2606-bra']],
  ['flare','Fit','Should I order flared or wide-leg pants for a Pilates collection?',
   'Compare NY6189+LBK6189 for a fit that opens below the knee with NY6231+CK6090 for a wider leg. These are different sets. If you want the same bra with both pants, request a separate pairing quote. Check the inseam and hem opening on the same size.',
   'Please send the thigh, knee, hem and inseam measurements for both sets in size M. Can either top be paired with both bottoms?', ['NY6189+LBK6189','NY6231+CK6090']],
  ['nylon','Fabric','Which yoga sets have a documented nylon and spandex blend?',
   'Fitclo lists 0636 at 68% nylon and 32% spandex, 230 gsm. The seamless TZ2557-6 lists 90% nylon and 10% spandex. Polyamide and elastane are the alternative fiber names here. Compare a physical sample for opacity and recovery before choosing a fabric.',
   'Please verify composition by garment for my chosen color and provide swatches, weight and a sample quote.', ['0636','TZ2557-6']],
  ['shorts','Fit','How do I compare two high-waist biker shorts before buying in bulk?',
   'Request the same size of 2301 and 4073. Measure the front rise, relaxed leg opening and inseam on a flat surface. Repeat the fit check after a wash. A shorter inseam or tighter opening can change how the shorts sit during movement.',
   'Please quote each style separately and send the size chart, measurement tolerance and a side-view photo for the same size.', ['2301','4073']],
  ['tennis','Stock','Are tennis outfits priced per dress or per matching set?',
   '4160 is a racerback tennis dress. QS6B0101 pairs a half-zip top with a skirt. Ask for prices per dress and per complete set, and verify whether liners or separate shorts are included. Keep garment and set counts separate when comparing quotes.',
   'Please itemize each component, lining, size options and packing unit. Can top and skirt sizes be selected independently?', ['4160','QS6B0101']],
  ['layers','Stock','Can I reorder the jacket separately from a workout set?',
   '3370 is a jacket and leggings set. TZ2578-15 includes a jacket, tank and capri leggings. Ask whether a component can be reordered on its own. For a standalone jacket, compare DWT7755 and confirm its color against your existing stock.',
   'Please quote complete sets and any separate jacket option. Can I approve a matching shade before a repeat order?', ['3370','TZ2578-15','DWT7755']],
  ['capri','Fit','How can I source a tank and capri leggings in different sizes?',
   'Start with the separate EBX7028 tank and A5796 capri leggings. Each style has its own quantity requirement. Confirm both size runs and dye shades before marketing them as a coordinated outfit.',
   'Please confirm minimums, available sizes and color matching for the tank and capris separately. Can both items ship together?', ['EBX7028','A5796']],
  ['waistband','Development','Can I change the waistband on a private label set?',
   'Adding a brand label leaves the garment pattern unchanged. For a V-waist reference, start with LD2681-Set. Compare TZ2588-3 and TZ2588-5 for a scrunch detail with different tops. A change to the rise or seam shape needs a development review and may change the minimum.',
   'Please compare the cost and minimum for branding an existing set versus changing the waistband pattern. What measurements do you need?', ['LD2681-Set','TZ2588-3','TZ2588-5']],
  ['wide-leg','Branding','Which wide-leg sets leave room for different logo placements?',
   'TZ2588-6 and TZ2588-8 have off-shoulder tops. TZ5529-19 has a halter tank. Compare the usable print area on the smallest size. On a layered top, specify which panel should carry the logo and check its position while worn.',
   'Please show the available print area on each top and quote a waistband logo separately. I will provide artwork dimensions.', ['TZ2588-6','TZ2588-8','TZ5529-19']],
  ['warmup','Fabric','How do I specify a brushed sweatshirt or a zip hoodie set?',
   'FWT3619 is a brushed half-zip sweatshirt. TZ3005-2 is a zip hoodie and wide-leg pants set. Do not assume the set has the same finish. Ask for a photo of the inside surface, fabric weight and composition for each garment.',
   'Please quote the sweatshirt per piece and the hoodie outfit per set. Include fabric details for every component and the sample lead time.', ['FWT3619','TZ3005-2']],
  ['jumpsuit','Development','What measurements should I confirm for an open-back yoga jumpsuit?',
   'For YY126, check torso length, strap adjustment, front rise and inseam together. A longer leg does not solve a short torso. If the stock proportions do not fit your size chart, ask for a revised pattern and a new sample before bulk approval.',
   'Please provide torso and inseam measurements for the smallest and largest available sizes. What changes would require custom development?', ['YY126']],
  ['split-moq','Stock','Can I split 50 sets across two different styles?',
   'TZ4506-3 and TZ4506-4 each have a catalog reference of 50 sets per style. Ordering 25 of each does not meet those individual references. '+terms.readyStock.trial+' Ask for written confirmation of any exception before choosing the assortment.',
   'Can you quote 25 sets of each style as a trial? If that split is unavailable, please quote 50 sets of one style and list the available colors.', ['TZ4506-3','TZ4506-4']],
  ['budget','Budget','How do I compare a two-piece and a three-piece set on the same budget?',
   'Ask for a price per complete sellable set. Compare the two-piece TZ5555-4 with the three-piece TZ4510-14. For a 50-set order, add the garment total, branding, packing, freight and any charges excluded from the quote, then divide by 50. A hypothetical $100 setup fee adds $2 per set on the first order.',
   'Please quote 50 complete sets of each option separately. Include a component list and separate one-time fees from repeat-order costs.', ['TZ5555-4','TZ4510-14']],
  ['sample-cost','Development','How much does it cost to sample an existing set versus a custom design?',
   terms.readyStock.sample+' '+terms.oem.sampleFee+' For a change to the strap or waistband on a reference like TZ2570-4, ask whether a new pattern is required. Confirm how many pieces are chargeable and whether revisions and courier costs are included.',
   'Please quote one unchanged sample and a separate custom version with a revised waistband. Itemize the pattern, sample pieces, revisions and courier charge.', ['TZ2570-4']],
  ['launch-date','Branding','Can branded activewear arrive in time for a studio opening?',
   terms.readyStock.dispatch+' For a logo on TZ2578-6 or TZ2557-8, work back from the opening date. Get separate dates for artwork approval, branding, packing, dispatch and arrival. If time is tight, ask whether an unbranded first shipment is possible.',
   'Please check availability by size and compare the earliest dispatch dates with and without a logo. Include your artwork deadline and transit estimate.', ['TZ2578-6','TZ2557-8']],
  ['freight','Shipping','Can Fitclo quote DDP shipping for a wholesale gym wear order?',
   terms.shipping+' For a hoodie set such as TZ5555-7, request carton dimensions, packed weight and the number of sets per carton. Give the city and postcode. Compare quotes for the same address and ask which duties, taxes and final delivery charges each includes.',
   'Please quote delivery for 50 sets to my postcode, showing packed weight and carton count. If DDP is available, list the included charges and any exclusions.', ['TZ5555-7']],
  ['repeat-order','Stock','Can I reorder only the best-selling sizes in the same color?',
   'A previous order does not reserve the next batch. Send the original style code, approved color reference and quantities by size. For TZ5558-11 or TZ9599-6, confirm that all pieces are available together and check any dye-lot variation against your retained sample before accepting a repeat order.',
   'Please check repeat availability for my size split, the minimum per color and whether the same fabric and dye lot are available. If the lot changed, can I review a swatch?', ['TZ5558-11','TZ9599-6']]
] as const;

export const buyerCases = questions.map(([id,topic,question,answer,brief,codes]) => ({
  id,topic,question,answer,brief,
  styles: codes.map(code => {
    const p = productCatalog.find(item => item.styleCode === code);
    if (!p || !productDetailLinks[p.id]) throw Error('Check buyer reference '+code);
    return { code, name:p.name, image:p.image, href:productDetailLinks[p.id], moq:p.moq };
  })
}));
