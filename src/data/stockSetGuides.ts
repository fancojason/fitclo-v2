// Only use matching evidence for each complete outfit.
type Shade = [name:string, hex:string];
type Detail = [heading:string, alt:string, check:string];
type Guide = {
  title:string; meta:string; intro:string; coverAlt:string; coverSize:number;
  sizes:string[]; sizeText:string; accent:string; defaultColor:number; material?:string;
  colors:Shade[]; example:[number,number,number]; details:Detail[]; review:string;
  brand:string; custom:string; questions:[string,string][]; colorAdvice:string;
  stockAsk:string; sampleAsk:string; comparison:string; compareTitle:string;
};
export const guides = {
  'TZ4208-3': {
    title:'Wholesale Open-Back Sports Bra & Flare Leggings Set | Fitclo',
    meta:'Wholesale TZ4208-3 pairs a padded halter bra with flare leggings in five colors, S–XL. Mix available sizes and colors from 20 sets or order one sample.',
    intro:'A padded halter bra with a wrap front and open back pairs with high-waisted leggings. The leg fits close through the thigh and flares below the knee.',
    coverAlt:'TZ4208-3 in three views, with an Ink Purple wrap front, a Black side view and a Misty Blue open back.',
    coverSize:800, sizes:['S','M','L','XL'], sizeText:'S · M · L · XL', material:'70% Nylon / 30% Spandex (70% Polyamide / 30% Elastane)', accent:'#623c57',
    defaultColor:4,example:[0,2,4],
    colors:[
      ['Black','#222124'],['Pearl Grey','#e4dfd8'],
      ['Misty Blue','#626e84'],['Lilac','#ac93aa'],['Ink Purple','#422437'],
    ],
    colorAdvice:'For a studio collection, try a dark core color alongside two softer shades. Compare Pearl Grey over your usual base layer in daylight.',
    review:'Where the flare begins',
    details:[
      ['Wrap-front neckline','Overlapping front panels of the Ink Purple halter bra','Raise both arms, then lean forward. Check whether the crossover stays flat and gives the coverage your customers expect.'],
      ['Open back','Narrow back strap and hardware on the Ink Purple halter bra','Check the position of the narrow back strap and the feel of the halter at the neck through a full reach.'],
      ['Flared hem','Ink Purple leggings laid flat to show the flare from knee to hem','Try the leggings with studio shoes and barefoot. Compare the break at the knee and check that the hem clears the floor.'],
    ],
    brand:'Mark the front of the bra or the leggings waistband on a photo. Include the logo width so we can check clearance from the crossover and seams.',
    custom:'For a higher neckline, a narrower flare or a shorter inseam, send the target measurements and a reference photo. Ask for a separate development sample.',
    stockAsk:'Please confirm available sizes, the price per complete set and the earliest dispatch date.',
    sampleAsk:'Please send the available sizes and inseam, then quote one sample and shipping separately.',
    comparison:'Fitted through the thigh with a wider hem below the knee. A narrow strap crosses the open back.',
    compareTitle:'Wrap front & flared leg',
    questions:[
      ['What is included in TZ4208-3?', 'Each set includes one padded, open-back halter sports bra and one pair of full-length flare leggings. The three views on the cover show the same style in different colors.'],
      ['Can I split 20 sets between colors and sizes?', 'Yes. You can mix available colors and sizes of TZ4208-3 to reach 20 complete sets. For example, request 10 Black, 6 Misty Blue and 4 Ink Purple, then specify the sizes for each color. We confirm each combination before you order.'],
      ['Do the bra and flare leggings use the same fabric?', 'Both pieces are specified as 70% nylon and 30% spandex, also called polyamide and elastane. Compare them together in daylight. The shade can vary slightly between fabric batches.'],
      ['How long are the flare leggings?', 'The size M reference length is 102 cm from waistband to hem. Check the full length on your sample and request the inseam separately.'],
      ['How do I choose a sample size?', 'Send the bust, underbust, waist and hip measurements of your fit model, plus the inseam you want. Ask for the corresponding garment measurements and available sizes in your preferred color.'],
      ['Is this bra suitable for high-impact training?', 'The bra has pads and a narrow back strap. A high-impact support rating has not been verified. Try the sample during the intended activity before describing the level of support to customers.'],
      ['Can I buy just one set first?', 'Yes. Request one complete sample in your chosen color and size. The sample price and shipping charge depend on the style and destination.'],
      ['When will an unbranded order ship?', 'Unbranded orders usually leave within 2–3 days after stock confirmation. Allow additional time for transit. A logo changes the production steps, so ask for a separate minimum and schedule.'],
    ],
  },
  'B-XL35+YK1339': {
    title:'Wholesale Halter Bra & Wide-Leg Yoga Pants Set | Fitclo',
    meta:'Shop B-XL35+YK1339 in 11 colors, XS–XL. Mix 20 sets across available colors and sizes or buy one sample. Main fabric is 75% nylon and 25% spandex.',
    intro:'The B-XL35 cropped halter bra has a softly squared neckline and low back. YK1339 pants fall wide from the upper thigh for a relaxed, full-length silhouette.',
    coverAlt:'Light Blue front and Cream Yellow back of the B-XL35 cropped halter bra with YK1339 wide-leg pants.',
    coverSize:1254,sizes:['XS','S','M','L','XL'],sizeText:'XS · S · M · L · XL',accent:'#275563',
    defaultColor:6,material:'75% Nylon / 25% Spandex (75% Polyamide / 25% Elastane)',example:[3,0,6],
    colors:[
      ['Olive Green','#545740'],['Gray Blue','#718ca5'],['Blueberry Blue','#263442'],['Black','#222224'],
      ['Cream Apricot','#e3d0b6'],['Lavender Purple','#c8b8e6'],['Light Blue','#a5e6f0'],['Cream Yellow','#fff0b6'],
      ['Pink','#ffc7d3'],['Rhumba Red','#8d1028'],['Dark Brown','#685254'],
    ],
    colorAdvice:'Start with the shades that suit your store. For pale colors, check coverage on both garments under the same lighting before you order.',
    review:'How the two pieces sit together',
    details:[
      ['Halter neckline','Close view of the Light Blue B-XL35 halter neckline and neck seam','Check the width of the neckline and the position of the underband. Raise both arms and note the gap between the bra and waistband.'],
      ['Low back and underband','Light Blue B-XL35 laid flat to show the curved back and stitched lower band','Compare the back coverage with your store’s usual crop tops. Check that the lower edge lies flat when you twist and reach.'],
      ['YK1339 hem length','Light Blue YK1339 pants falling wide from the thigh to the shoes','Measure the outside leg from the top of the waistband. Try the pants with the shoes your customers wear and check how the fabric falls over the foot.'],
    ],
    brand:'For a small chest mark or a logo on the upper leg, send the placement and finished width for each piece. Ask for a separate quote if both pieces need branding.',
    custom:'For a longer bra or a different pant length, send a marked photo and the finished measurements for each piece. Request a sample, minimum and timeline for the revised cut.',
    stockAsk:'Please check both pieces in the requested sizes and quote the price per set and earliest dispatch date.',
    sampleAsk:'Please confirm the bra and pant measurements, then quote one complete sample and shipping separately.',
    comparison:'More room through the thigh and knee, with a softly squared neckline and a low, curved back.',
    compareTitle:'Square neck & wide leg',
    questions:[
      ['Which pieces come with B-XL35+YK1339?', 'One set contains the B-XL35 cropped bra and one pair of YK1339 wide-leg pants. Use the full style code when ordering so the correct top is paired with the pants.'],
      ['Do I need to buy 20 sets in each color?', 'No. The minimum is 20 complete sets of B-XL35+YK1339 in total. You can mix available colors and sizes. Both pieces must be available for each combination.'],
      ['Can I order a different size for the bra and pants?', 'Both pieces have size labels from XS to XL. If you need a combination such as an M bra and L pants, specify both labels. We will check whether that pairing is available before you order.'],
      ['What fabric is specified for B-XL35+YK1339?', 'The main fabric is 75% nylon and 25% spandex, also called polyamide and elastane. Ask for the separate fiber declarations for both pieces, including any lining, before printing care labels.'],
      ['How long are the wide-leg pants?', 'The size M YK1339 pants have a reference garment length of 104 cm. This is the full pant length. Ask for the inseam separately and check it on the sample with your preferred shoes.'],
      ['Are pads supplied with the bra?', 'The detail photo shows a separate pad next to the opening in the bra. Ask us to confirm what comes with your chosen color and size before listing it for retail.'],
      ['Can I check one color before placing a wholesale order?', 'Yes. You can buy one complete sample. Send your color, size and shipping destination for the sample price and freight quote. For pale shades, compare the bra and pants side by side in daylight.'],
      ['Does the 2–3 day dispatch window include a logo?', 'This is the usual dispatch window for unbranded orders after stock confirmation. Transit time is additional. Logo minimums and lead times depend on the method and placement.'],
    ],
  },
} satisfies Record<string, Guide>;
export type SetCode = keyof typeof guides;
