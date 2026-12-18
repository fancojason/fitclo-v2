const publication = {
  date: 'December 18, 2026',
  publishedIso: '2026-12-18',
  readTime: '4 min read',
  linkText: 'Read Article',
};

export const assortment = {
  ...publication,
  type: 'Wholesale planning',
  title: 'Flare vs Regular Leggings: Which Should You Stock?',
  link: '/blogs/flare-vs-regular-leggings-wholesale/',
  desc: 'Compare fitted and flared leggings with a 120-pair first buy, a sell-through calculator and a way to spot demand for petite inseams.',
};
export const rise = {
  ...publication,
  type: 'Leggings development',
  title: 'Low-Rise Leggings for Short Torsos: What Should Change?',
  link: '/blogs/low-rise-leggings-short-torso-fit/',
  desc: 'See how two 22 cm front rises fit differently. Specify waistband height, front and back rise, and seated coverage on a sample.',
};
export const jackets = {
  ...publication,
  type: 'Matching set development',
  title: 'Cropped vs Full-Length Workout Jackets: Where Should the Hem Sit?',
  link: '/blogs/cropped-vs-full-length-workout-jackets/',
  desc: 'Compare zip jacket lengths over two leggings rises. Measure hem overlap, check sleeve pull and write a clearer size chart for a matching set.',
};

export const fitGuides = [assortment, rise, jackets];
