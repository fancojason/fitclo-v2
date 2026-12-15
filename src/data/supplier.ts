import { businessFacts as facts } from './businessFacts';

export const supplier = {
  updated: '2026-12-15',
  url: 'https://www.fitcloo.com/supplier-facts/',
  summary: `Fitclo manufactures activewear in ${facts.factoryLocation} for brands, retailers and studios. Buyers can source existing yoga sets, leggings and sports bras, add private labels to eligible styles or develop a custom product.`,
  routes: [
    {
      id: 'stock', name: 'Ready-stock activewear', href: '/ready-to-ship/',
      description: 'Choose an existing style when the fit and color already meet your needs.',
      terms: [facts.readyStock.trial, facts.readyStock.sample, facts.readyStock.dispatch],
      ask: 'Send the style code, colors and units per size. Ask which variants can ship together.'
    },
    {
      id: 'private-label', name: 'Private label on existing styles', href: '/private-label/',
      description: 'Use an existing garment with your own logo, hang tags or packaging.',
      terms: ['Confirm garment availability and branding minimums separately. A stock trial does not guarantee the same minimum for printed labels or packaging.', 'Request a quote for artwork setup, sample approval and application time. Unbranded dispatch estimates do not apply.'],
      ask: 'Send your vector logo, placement, print width and packaging brief with the selected style.'
    },
    {
      id: 'oem', name: 'Custom OEM and ODM development', href: '/oem-activewear-manufacturer/',
      description: 'Choose development when you need a different fit, construction, fabric or color.',
      terms: [facts.oem.moq, facts.oem.sampleFee, facts.oem.sampleDevelopment, facts.oem.bulkProduction],
      ask: 'Send a tech pack or reference photos, size chart, fabric requirements and quantities by color.'
    }
  ],
  shipping: facts.shipping,
  checks: [
    ['Colorfastness', '/blogs/activewear-colorfastness-testing-guide/', 'Ask which fabric, dye lot and color were tested. Check the test method and result against the intended use.'],
    ['Sports bra padding', '/blogs/sports-bra-padding-options-manufacturing-guide/', 'Specify removable or fixed pads and check movement, edge visibility and shape after washing.'],
    ['Fabric selection', '/blogs/fabrics/', 'Compare composition, weight, opacity and stretch recovery on the actual sample.'],
    ['Production inspection', '/activewear-quality-control-inspection/', 'Agree on measurement tolerances and inspection points before the bulk order.']
  ]
};
