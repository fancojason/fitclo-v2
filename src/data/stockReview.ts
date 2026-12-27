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
  "TZ2578-6": {
    "path": "/products/tz2578-6/",
    "check": "Confirm the stripe color with a side photo of the capris. Check the distance between the crossed straps on the back of the tank and where the hem sits below the knee.",
    "colors": [
      "Brown with Pink",
      "Blue",
      "Black with Blue"
    ]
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
