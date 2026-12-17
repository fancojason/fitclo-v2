// The public profile is self-reported on /capabilities/. A production slot needs separate confirmation.
export const profile = 'Fitclo reports a 16,000 m² facility in Guangzhou, China, 500+ employees and monthly capacity of 450,000 pieces across its production operations. Available capacity depends on the style, materials and production schedule.';

export const review = [
  {
    name: 'Production site',
    ask: 'Which site will cut, sew and finish this style?',
    evidence: 'Request the site address and a dated walkthrough tied to your sample code. Identify any outside embroidery, printing or packing partners.',
    hold: 'The quote names a different company or site with no explanation.',
    link: '/capabilities/', label: 'Read the factory profile'
  },
  {
    name: 'Capacity by release',
    ask: 'Can the factory deliver my size mix in two releases?',
    evidence: 'Ask for fabric readiness, the sewing window, inspection date and dispatch date for each release. Confirm which dates are reserved and when they expire.',
    hold: 'Only a monthly output figure is available.',
    link: '/sourcing/switch-activewear-manufacturer/', label: 'Plan a staged transfer'
  },
  {
    name: 'Fit and fabric',
    ask: 'Can a second factory preserve our best seller?',
    evidence: 'Give each supplier the same approved sample revision and measurement method. Compare waist recovery, rise and inseam in three sizes after the same wash cycle.',
    hold: 'The trial uses a substitute fabric without a new approval.',
    link: '/blogs/activewear-reorder-fabric-substitution/', label: 'Review a fabric change'
  },
  {
    name: 'Private label',
    ask: 'Will our logo work on the production fabric?',
    evidence: 'Compare a branded sample with the approved artwork. Check dimensions, placement, puckering and the feel of the backing against skin after washing.',
    hold: 'The only example uses a different fabric or application method.',
    link: '/blogs/premium-embroidery-logo-customization/', label: 'Watch the embroidery process'
  },
  {
    name: 'Quality issues',
    ask: 'Who can stop packing if measurements drift?',
    evidence: 'Ask who records the affected lot, separates units, approves rework and signs off the repeat inspection. Agree on who pays for each step.',
    hold: 'A failed measurement has no assigned reviewer or follow-up date.',
    link: '/activewear-quality-control-inspection/', label: 'Plan inspection points'
  },
  {
    name: 'Warehouse receipt',
    ask: 'Will our warehouse receive complete sets by SKU?',
    evidence: 'Ask for one sample carton list, matching barcode scans and a count by component, color and size. Reconcile complete sets to the purchase order.',
    hold: 'Carton totals match but tops and bottoms cannot be paired by size.',
    link: '/sourcing/bulk-activewear-importers/', label: 'Check sellable quantities'
  }
];
