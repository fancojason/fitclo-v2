// Product-level buying notes. Omitted sizes and fabric have no verified value.
// A pictured shade is a reference for a stock check, never an availability claim.
type Review = {
  path: string;
  check: string;
  colors?: string[];
  sizes?: string[];
  fabric?: string;
  chart?: string;
  cover?: string;
};

const reviews: Record<string, Review> = {
  "3708": {
    "path": "/products/3708/",
    "check": "Check the length of the inner short separately from the loose outer layer. Ask for the fabric label for each layer and compare both hems during a long stride.",
    "colors": [
      "Soft White",
      "Burgundy",
      "Olive Green",
      "Prussian Blue",
      "Chocolate Brown",
      "Corn Yellow",
      "Moon Gray",
      "Pure Blue",
      "Black"
    ],
    "sizes": [
      "4",
      "6",
      "8",
      "10"
    ]
  },
  "3918": {
    "path": "/products/3918/",
    "check": "Compare the print alignment at the waist and side seams. Place the intended phone size in each inner pocket and check movement during a lunge. Ask for separate shell and shorts fiber labels."
  },
  "0636": {
    "path": "/products/0636/",
    "check": "Use the numeric label on both pieces. Check the bra strap crossing and measure the front rise at the lowest point of the V. Compare the fit in a squat before grading the next size.",
    "colors": [
      "Damson Purple",
      "Van Dyke Brown",
      "Fawn",
      "Caramel Brown",
      "Magic Forest Green",
      "Pumpkin Yellow",
      "Bluebird",
      "Smoky Purple",
      "Mint Green",
      "Blossom Pink",
      "Fuchsia",
      "Pine Green",
      "Raven Grey",
      "Crushed Limestone",
      "Lemon Yellow",
      "Rose Bloom",
      "Coffee Brown",
      "Pomegranate Red",
      "Dress Blues",
      "Black"
    ],
    "sizes": [
      "4",
      "6",
      "8",
      "10"
    ]
  },
  "WT6089+NY1401+YK1352": {
    "path": "/products/wt6089-ny1401-yk1352/",
    "check": "Check each garment code on the packing list. Tie the outer top over the inner bra, then compare sleeve reach and the gap above the leggings with the tie relaxed.",
    "colors": [
      "White",
      "Cream Yellow",
      "Pink",
      "Black",
      "Blueberry Blue",
      "Rumba Red"
    ]
  },
  "CX6306+CK6306": {
    "path": "/products/cx6306-ck6306/",
    "check": "Ask for a separate fiber label and fabric weight for the cropped sweatshirt and the pants. Compare the two pieces in daylight, then wash them together to check for uneven shrinkage."
  },
  "TZ5558-11": {
    "path": "/products/tz5558-11/",
    "check": "Try the jacket over the bra with the zipper closed. Check thumbhole reach and pocket access, then compare the brushed surfaces of the jacket and leggings after one wash.",
    "colors": [
      "Black",
      "Cherry Blossom",
      "Coastal Blue",
      "Wine Red",
      "Cream White"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ5560-2": {
    "path": "/products/tz5560-2/",
    "check": "Check the back straps with the arms overhead. Compare the gathered seam before and after stretching the leggings, and check the lightest shade under bright light.",
    "colors": [
      "Pearl White",
      "Muted Sage Green",
      "Haze Blue",
      "Ankara Red",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "FC-SET-112": {
    "path": "/products/fc-set-112/",
    "check": "Check the skirt length at the front, side and back with the top in place. Ask for a photo inside the skirt and a separate note on any inner layer before naming it in your range."
  },
  "FC-SET-113": {
    "path": "/products/fc-set-113/",
    "check": "Try the halter and check the fit at the neck. Compare the knee width and hem width of the pants and measure the inseam with your intended footwear."
  },
  "FC-SET-120": {
    "path": "/products/fc-set-120/",
    "check": "Compare the crossing point of the broad straps with your preferred back coverage. For the pants, record the front rise and flat hem width separately from the inseam."
  },
  "FC-SET-125": {
    "path": "/products/fc-set-125/",
    "check": "Check whether the contrast trim lies flat around the armholes. Measure the shorts at the inside leg and check the thigh opening after a few minutes of seated wear."
  },
  "FC-SET-126": {
    "path": "/products/fc-set-126/",
    "check": "Check how the two pairs of straps sit when reaching forward. Measure the height of the waistband at the front and the back before deciding where to place a label."
  },
  "NY1339+D-XL41+YK1554": {
    "path": "/products/ny1339-d-xl41-yk1554/",
    "check": "Name D-XL41 or YK1554 in each requested combination. Ask for a packing list and a separate price for each bottom option before counting units for a mixed order."
  },
  "RXTZ1401": {
    "path": "/products/rxtz1401/",
    "check": "Ask for a photo of the tie both open and fastened. Confirm the inner layer and the bottom on the sample packing list before comparing the outfit price with another set."
  },
  "TZ2557-1": {
    "path": "/products/tz2557-1/",
    "check": "Check neck tension and the gathered center front on the halter bra. Measure the shorts inseam separately. For a longer top, compare the tank in TZ2557-4."
  },
  "TZ2557-4": {
    "path": "/products/tz2557-4/",
    "check": "Measure the tank from the neck seam to the hem and check its overlap with the shorts waistband. Use TZ2557-1 for a comparison with the shorter bra."
  },
  "TZ2578-6": {
    "path": "/products/tz2578-6/",
    "check": "Confirm the stripe color with a side photo of the capris. Check the distance between the crossed straps on the back of the tank and where the hem sits below the knee.",
    "colors": [
      "Brown with Pink",
      "Blue",
      "Black with Blue"
    ]
  },
  "TZ5555-6": {
    "path": "/products/tz5555-6/",
    "check": "Check the zipper length against the cropped hem. Compare the inside of the hoodie with the reverse of the shorts and ask for separate fiber labels before printing care instructions."
  },
  "TZ8793-17": {
    "path": "/products/tz8793-17/",
    "check": "Measure the upper edge of the bandeau relaxed and gently extended. Check how the neckline sits during a reach and how much space remains above the leggings."
  },
  "TZ8793-8": {
    "path": "/products/tz8793-8/",
    "check": "Check the crossing position of the straps and the inside finish of the bra. Measure the capri hem opening and note where it sits on the calf in the requested size."
  },
  "TZ9615-2": {
    "path": "/products/tz9615-2/",
    "check": "Compare the piping at the bra and shorts under the same light. Check the side opening in a long stride and ask for an interior view before specifying any liner."
  },
  "TNT-9+10": {
    "path": "/products/tnt-9-10/",
    "check": "Check the volume at both sides of the bubble hem. Review the waistband seam and measure the inner shorts separately. Request the skirt fabric and lining details without the styled top."
  },
  "TZ2557-8": {
    "path": "/products/tz2557-8/",
    "check": "Check the depth of the V neckline, the lower edge of the tank and the waistband together. Measure the leggings to the ankle to distinguish this outfit from the shorts versions.",
    "colors": [
      "Black",
      "Date Brown",
      "Pink Drink",
      "Graish Blue",
      "Delicate Red"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ4506-3": {
    "path": "/products/tz4506-3/",
    "check": "Check the width of the contrast binding and the shape of the halter back. Compare the flare from knee to hem with the shorter leg on TZ4506-4 before selecting a style.",
    "colors": [
      "Brown",
      "Sakura Pink",
      "Blue"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ4506-4": {
    "path": "/products/tz4506-4/",
    "check": "Check the actual inseam against your intended cropped length. Compare the halter binding with the pants in daylight. For a full flare, compare TZ4506-3.",
    "colors": [
      "Sakura Pink",
      "Wave Blue",
      "Meadow Mist",
      "Coffee",
      "Blue Ribbon",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ4510-14": {
    "path": "/products/tz4510-14/",
    "check": "Request all three garments in one shade. Zip the jacket over the bra and check pocket placement, then compare the waist height and the back seam of the leggings.",
    "colors": [
      "Green Sheen",
      "Raspberry Red",
      "Black Coffee",
      "Aubergine",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ4535-12": {
    "path": "/products/tz4535-12/",
    "check": "Measure the short sleeve opening and try the top with arms raised. Compare the flare at the knee and hem and check the leg length with your intended footwear.",
    "colors": [
      "Light Khaki",
      "Smoky Blue",
      "Misty Dusk Blue",
      "Reddish Brown",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ5555-4": {
    "path": "/products/tz5555-4/",
    "check": "Check the width of the square neckline and measure the inside leg of the cropped pants. Note the hem position on your fit model before naming the length in your store.",
    "colors": [
      "Cream White",
      "Sunny Orange",
      "Millennial Pink",
      "Wine Red",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ5555-7": {
    "path": "/products/tz5555-7/",
    "check": "Compare the hoodie length with the pants rise and check the drape at the wide hem. Ask for a daylight photo of the chosen red shade on both pieces.",
    "colors": [
      "Black",
      "Cherry Blossom",
      "Cherry Red",
      "Cream White",
      "Wine Red"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ9599-6": {
    "path": "/products/tz9599-6/",
    "check": "Check the neckline depth with the shoulders relaxed. Measure the sleeve and trouser length separately and compare the width of the pants at the thigh and hem.",
    "colors": [
      "Black",
      "Cream",
      "Olive",
      "Charcoal",
      "Pink"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "TZ9616-2": {
    "path": "/products/tz9616-2/",
    "check": "Compare the V neckline and the underband with your usual coverage. Check the depth of the waistband at center front, especially when ordering the lighter shades.",
    "colors": [
      "White Smoke",
      "Haze Blue",
      "Lilac",
      "Peacock Blue",
      "Ink Purple",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  },
  "YW572+KW441": {
    "path": "/products/yw572-kw441/",
    "check": "Check the back strap crossing and measure the pocket opening and depth with your planned phone size. Ask for a side photo with the pocket in use before positioning a logo.",
    "colors": [
      "Creamy Apricot",
      "Cyan",
      "Yellow",
      "Wine Red",
      "Ecru Olive",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ]
  }
};

export function stockReview(sku: string, path: string) {
  const entry = reviews[sku];
  return entry?.path === path ? entry : undefined;
}

export function reviewedSet(product: any, path: string, images: string[]) {
  const entry = stockReview(product.sku, path);
  if (!entry) throw new Error('Check set review ' + product.sku);
  const references = [...new Set([...[product.image].flat(), ...images])]
    .filter((url: string) => !/warehouse|customiz|matching-series|matching-recommendation|\/shared\//i.test(url));
  return {
    ...product, color: entry.colors, size: entry.sizes, image: references,
    additionalProperty: [
      ...(product.additionalProperty || []).filter((p: any) => !/^(?:colors?(?: shown)?|sizes?|moq|sample)$/i.test(p.name)),
      {'@type':'PropertyValue', name:'Unbranded MOQ', value:'20 sets per style'},
      {'@type':'PropertyValue', name:'Sample', value:'1 unbranded set'},
    ],
  };
}
