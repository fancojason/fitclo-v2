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
  "2301": {
    "path": "/products/2301/",
    "check": "Measure the inside leg to the hem and the relaxed leg opening. Check where the curved waistband seam falls when seated. Order the shorts on their own.",
    "colors": [
      "Brown"
    ]
  },
  "3366": {
    "path": "/products/3366/",
    "check": "Compare the depth of the scoop at the front and back. Record the relaxed underband and waistband widths separately so the two fits can be checked against your size range.",
    "colors": [
      "Charcoal",
      "Dusty Pink"
    ],
    "sizes": [
      "4",
      "6",
      "8",
      "10"
    ],
    "fabric": "68% Nylon / 32% Spandex (68% Polyamide / 32% Elastane)"
  },
  "3370": {
    "path": "/products/3370/",
    "check": "Zip the jacket fully and raise both arms. Compare sleeve length and hem movement with the rise of the leggings. Specify the jacket and legging sizes on the same request.",
    "colors": [
      "Black",
      "Coffee Brown",
      "Raven Grey",
      "Fuchsia",
      "Navy Blue",
      "Crushed Limestone",
      "Pomegranate Red",
      "Fawn",
      "Lemon Yellow",
      "Blossom Pink",
      "Caramel Brown",
      "Bluebird",
      "Van Dyke Brown",
      "Magic Forest Green"
    ],
    "sizes": [
      "4/S",
      "6/M",
      "8/L",
      "10/XL"
    ],
    "fabric": "68% Nylon / 32% Spandex (68% Polyamide / 32% Elastane)"
  },
  "3378": {
    "path": "/products/3378/",
    "check": "Check the straight neckline with the arms lifted and the straps under light tension. Pair that check with a seated waist measurement on the leggings.",
    "colors": [
      "Black",
      "Coffee Brown",
      "Raven Grey",
      "Fuchsia",
      "Navy Blue",
      "Pomegranate Red",
      "Crushed Limestone",
      "Rose Pink",
      "Fawn",
      "Lemon Yellow",
      "Blossom Pink",
      "Caramel Brown",
      "Bluebird",
      "Van Dyke Brown",
      "Magic Forest Green"
    ],
    "sizes": [
      "4/S",
      "6/M",
      "8/L",
      "10/XL"
    ],
    "fabric": "68% Nylon / 32% Spandex (68% Polyamide / 32% Elastane)"
  },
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
  "4073": {
    "path": "/products/4073/",
    "check": "Check the distance from the waist seam to the hem at the side and the inseam down the inner leg. Compare hem pressure on the thigh when seated.",
    "colors": [
      "Beige"
    ]
  },
  "4160": {
    "path": "/products/4160/",
    "check": "Check armhole coverage and skirt length at the side during a reach. Ask for an inside view to confirm whether shorts are supplied and how they attach before describing the dress to customers.",
    "colors": [
      "Dark Grey",
      "Red"
    ],
    "sizes": [
      "4",
      "6",
      "8",
      "10"
    ],
    "fabric": "68% Nylon / 32% Spandex (68% Polyamide / 32% Elastane)"
  },
  "5296": {
    "path": "/products/5296/",
    "check": "Ask for the front rise from the crotch to the top of the ribbed band. Check how the low waist and leg openings sit after a squat, using the same sample size for each measurement.",
    "colors": [
      "Bright Blue",
      "Muted Red"
    ]
  },
  "5496": {
    "path": "/products/5496/",
    "check": "Measure the waist depth and inseam on a flat sample. Check whether the hem sits at the ankle on your fit model and whether the band rolls after bending.",
    "colors": [
      "Blue Green"
    ]
  },
  "sm2606-bra": {
    "path": "/products/sm2606-bra/",
    "check": "Check the binding at the base of the V for puckering. Compare the band length at rest and on the body. Request the bra separately from the leggings in the photo.",
    "colors": [
      "Green",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "75% Nylon / 25% Spandex (75% Polyamide / 25% Elastane)",
    "chart": "/images/products/reference/sm2606-bra/colors.webp"
  },
  "TZ5529-19": {
    "path": "/products/tz5529-19/",
    "check": "Fit the halter and pants separately. Record the tank length from the shoulder and the inseam to the hem, then check how much of the waist is exposed with arms raised.",
    "colors": [
      "Ink Blue",
      "Goose Yellow",
      "Linen",
      "Cherry Blossom Pink",
      "Dream Blue",
      "Black"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "chart": "/images/products/reference/tz5529-19/colors.webp"
  },
  "EBX7028": {
    "path": "/products/ebx7028/",
    "check": "Compare the length from shoulder to hem with your regular tank. Check that the contrast trim lies flat at the neckline and lower edge. The bottoms are for styling.",
    "colors": [
      "Black",
      "Cherry Red",
      "Lime Green",
      "Badge Blue",
      "Deep Chocolate Brown",
      "Oat Beige",
      "Peach Pink",
      "Moss Green",
      "Bright Blue",
      "Slate Blue",
      "Fig Purple"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "78% Nylon / 22% Spandex (78% Polyamide / 22% Elastane)",
    "chart": "/images/products/reference/ebx7028/colors.webp"
  },
  "B3086": {
    "path": "/products/b3086/",
    "check": "Check the strap spacing and the width of the underband on the bra alone. For a coordinated capri outfit, request B3086+K7013 as a separate style.",
    "colors": [
      "Brown with white dots",
      "Navy with white dots",
      "Black with white dots",
      "White with black dots"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "77% Polyester / 23% Spandex"
  },
  "B3086+K7013": {
    "path": "/products/b3086-k7013/",
    "check": "Compare the print scale and base shade of both pieces in daylight. Confirm that the lower piece is K7013 and check where the capri hem falls on the calf.",
    "colors": [
      "Brown with white dots",
      "Navy with white dots",
      "Black with white dots"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "77% Polyester / 23% Spandex"
  },
  "NY6231+CK6090": {
    "path": "/products/ny6231-ck6090/",
    "check": "Ask for a front view with the waist folded and unfolded. Compare the folded depth with the bra band and measure the leg opening across the flat hem.",
    "colors": [
      "Light Blue with Dark Trim",
      "Burgundy with Light Blue",
      "Dark Blue with Yellow"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "75% Nylon / 25% Spandex (75% Polyamide / 25% Elastane)"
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
  "A5796": {
    "path": "/products/a5796/",
    "check": "Check the position of the V seam across the back. Measure from the crotch to the hem and record how far the leg ends below the knee on your fit model.",
    "colors": [
      "Burgundy"
    ]
  },
  "CK6258": {
    "path": "/products/ck6258/",
    "check": "Measure the waist at the center of the V and check how the fitted hem sits at the ankle. Compare the opening with CK6259 if you also need a flare.",
    "colors": [
      "Espresso Brown",
      "Shark Grey",
      "Berry Red",
      "Black"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "90% Nylon / 10% Spandex (90% Polyamide / 10% Elastane)",
    "chart": "/images/products/reference/ck6258/colors.webp"
  },
  "CK6259": {
    "path": "/products/ck6259/",
    "check": "Measure from the knee to the hem and compare the flat hem width with CK6258. Check floor clearance with the shoes planned for your product photography.",
    "colors": [
      "Light Blue",
      "Burgundy"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "90% Nylon / 10% Spandex (90% Polyamide / 10% Elastane)"
  },
  "DWT7755": {
    "path": "/products/dwt7755/",
    "check": "With the zipper closed, check collar height and sleeve reach using the thumbholes. Record the back length from the collar seam and check how the zipper sits when seated.",
    "colors": [
      "Bright Blue"
    ]
  },
  "FWT3619": {
    "path": "/products/fwt3619/",
    "check": "Check the half zip at the neck and test the adjustable drawcord at the hem. Confirm the fiber label against the garment specification before printing care labels. The bottoms are shown for styling.",
    "colors": [
      "Off White",
      "Red",
      "Brown",
      "Navy",
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "95% Polyester / 5% Elastane",
    "chart": "/images/products/reference/fwt3619/navy-back.webp",
    "cover": "/images/products/reference/fwt3619/navy-front.webp"
  },
  "FWX2551": {
    "path": "/products/fwx2551/",
    "check": "Try a forward bend and an overhead reach. Check for pressure at the neck and whether the underband stays in place. Ask for an inside view to confirm the cup construction.",
    "colors": [
      "Black",
      "Burgundy",
      "Peacock Blue",
      "Pearl Grey"
    ],
    "chart": "/images/products/reference/fwx2551/colors.webp"
  },
  "NY6189+LBK6189": {
    "path": "/products/ny6189-lbk6189/",
    "check": "Confirm the bra and pant color pairing from a single front view. Check the side tie when seated and measure the flare across the hem to compare sizes.",
    "colors": [
      "Vintage Purple & White",
      "White & Brown",
      "Brown & Pink"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "75% Nylon / 25% Spandex (75% Polyamide / 25% Elastane)",
    "chart": "/images/products/reference/ny6189-lbk6189/colors.webp"
  },
  "QS6B0101": {
    "path": "/products/qs6b0101/",
    "check": "Lay the top above the skirt to compare the stripes at sleeve and waist. Ask for an inside view of the skirt and confirm the slit length and coverage before ordering.",
    "colors": [
      "White",
      "Green",
      "Blue"
    ],
    "chart": "/images/products/reference/qs6b0101/colors.webp"
  },
  "TZ2588-3": {
    "path": "/products/tz2588-3/",
    "check": "Check the halter neckline at the back of the neck and the amount of gathering at the seat. Specify the halter top when comparing this outfit with TZ2588-5.",
    "colors": [
      "Red",
      "Pale Yellow"
    ]
  },
  "TZ2588-5": {
    "path": "/products/tz2588-5/",
    "check": "Lift both arms to check neckline movement. Compare the rear gathering and the V waist on the fitted leggings. The wide-leg version is TZ2588-6.",
    "colors": [
      "Brown",
      "Pale Yellow"
    ]
  },
  "TZ2588-6": {
    "path": "/products/tz2588-6/",
    "check": "Measure the V waist and the flat hem opening on the wide-leg pants. Check the height of the off-shoulder neckline with the sleeves extended.",
    "colors": [
      "Black",
      "Ice Pink",
      "Chestnut Brown",
      "Vintage Red",
      "Light Oat Yellow"
    ],
    "chart": "/images/products/reference/tz2588-6/colors.webp"
  },
  "TZ2588-8": {
    "path": "/products/tz2588-8/",
    "check": "Ask for a view of the inside shoulder to confirm how the visible strap layer is attached. Check the crossover waistband flat and on the body before deciding label placement.",
    "colors": [
      "Brown",
      "Pale Yellow"
    ]
  },
  "TZDKYY488": {
    "path": "/products/tzdkyy488/",
    "check": "Check the back opening and the spacing of the narrow straps. Compare tank length and shorts rise together, then test the short leg opening when seated.",
    "colors": [
      "Pink"
    ]
  },
  "WXYY489": {
    "path": "/products/wxyy489/",
    "check": "Check the two openings at the back and the distance between the paired straps. Request a photo of the inner front if cup construction affects your order.",
    "colors": [
      "Black"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "75% Nylon / 25% Spandex (75% Polyamide / 25% Elastane)"
  },
  "XTNY7025": {
    "path": "/products/xtny7025/",
    "check": "Measure the width of the square neckline and check that the narrow straps lie flat at the straight back edge. Compare coverage during a forward reach.",
    "colors": [
      "Ivory"
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "fabric": "80% Nylon / 20% Spandex (80% Polyamide / 20% Elastane)"
  },
  "Y4100": {
    "path": "/products/y4100/",
    "check": "Compare the overlap at the front of the band with the width at the side. Check neck comfort during a forward bend. The matching leggings are shown for styling.",
    "colors": [
      "Pale Yellow"
    ]
  },
  "YY126": {
    "path": "/products/yy126/",
    "check": "Check the shoulder-to-crotch length as well as the inseam. A longer torso can change the height of the back band and the position of the flare.",
    "colors": [
      "Black",
      "Glacier White",
      "Powder Pink",
      "Khaki",
      "Cherry Red",
      "Deep Chocolate Brown",
      "Navy Blue",
      "Lead Grey"
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "chart": "/images/products/reference/yy126/colors.webp"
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
