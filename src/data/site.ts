// All page copy and settings live here. Edit this file to change the site's text.

export const site = {
  name: 'Elsewhere',
  title: 'Elsewhere — Synthetic data for Earth observation',
  description:
    'Elsewhere generates synthetic satellite data for the places, sensors and events your training data never reached. Train here. Deploy elsewhere.',
  // TODO: replace placeholders before going live
  email: '[EMAIL]',
  pilotPrice: '[PILOT PRICE]',
  location: 'Berlin',
};

export const nav = [
  { label: 'What we generate', href: '#generate' },
  { label: 'How it works', href: '#how' },
  { label: 'Pilot', href: '#pilot' },
  { label: 'FAQ', href: '#faq' },
];

export const hero = {
  kicker: 'Train here. Deploy elsewhere.',
  headline: ['Synthetic data for', 'Earth observation.'],
  body: 'Your model learned one country, one sensor, one season. We generate labelled satellite data for the ones it has not seen, and measure the gain on your own test set. No new labels needed.',
  captionLeft: 'REAL SCENE · VILLAGE, RAIL CORRIDOR, FIELDS',
  captionRight: 'This scene is real. We generate the ones nobody has captured yet.',
};

export const problem = {
  eyebrow: '01 — THE PROBLEM',
  title: 'Labels stop at the border.',
  paragraphs: [
    'Every Earth observation model is trained somewhere. Then a customer asks for another country, a different satellite, a flood that happened once in thirty years. Accuracy quietly collapses, and new labels take months.',
    'In the EarthShift benchmark, eight geospatial foundation models performed around 20% worse out of distribution, regardless of architecture or size.',
  ],
  closing: 'Elsewhere fills that gap with synthetic training data built for the exact place, sensor and event you need.',
};

export const generate = {
  eyebrow: '02 — WHAT WE GENERATE',
  title: 'Synthetic scenes that obey the sensor.',
  items: [
    { tag: 'OPTICAL', title: 'Multispectral imagery', text: 'Sentinel-2-like scenes with realistic band statistics, haze, cloud and seasonal change.' },
    { tag: 'RADAR', title: 'SAR backscatter', text: 'Sentinel-1-like VV and VH tiles with speckle, geometry and bright-scatterer behaviour preserved.' },
    { tag: 'RARE OBJECTS', title: 'Rare objects, real backgrounds', text: 'Solar parks, wind turbines, damaged buildings — placed on real backgrounds from your target region.' },
    { tag: 'LABELS INCLUDED', title: 'Labels that match by construction', text: 'Every image ships with its masks, boxes or points. Generated from the label, so they always match.' },
  ],
};

export const how = {
  eyebrow: '03 — HOW IT WORKS',
  title: 'From a domain gap to a measured lift.',
  steps: [
    { title: 'Profile the target', text: 'You share unlabelled imagery from the region or sensor you need. No new labels required.' },
    { title: 'Generate', text: 'We generate scenes two ways: diffusion models tuned to your sensor, and real objects placed into real scenes from your region. You get whichever works better.' },
    { title: 'Check the physics', text: 'We compare band statistics, speckle and geometry with real data, and discard every image that fails.' },
    { title: 'Prove the lift', text: 'We measure the gain on your real, held-out test set — against your baseline and classic augmentation.' },
  ],
};

export const useCases = {
  eyebrow: '04 — WHERE IT MATTERS',
  title: 'Built for the places nobody labelled.',
  items: [
    {
      title: 'Energy infrastructure',
      text: 'Map solar parks and wind turbines in countries with no public asset register, using a model trained in one that has.',
      image: 'uc-industrial',
      width: 1200,
      alt: 'Aerial view of an industrial site with rooftops, roads, trucks and parking',
    },
    {
      title: 'Disaster and insurance',
      text: "Prepare damage models for events that have not happened yet in your portfolio's regions.",
      image: 'uc-marina',
      width: 1200,
      alt: 'Aerial view of a marina with hundreds of moored boats',
    },
    {
      title: 'Land and agriculture',
      text: 'Take a crop or land-cover model to a new country, climate or season without starting the labelling from zero.',
      image: 'uc-fields',
      width: 1159,
      alt: 'Aerial view of small farm fields, ponds and a road',
    },
  ],
};

export const pilot = {
  eyebrow: '05 — THE PILOT',
  title: 'Twelve weeks. Two decision gates. One honest number.',
  body: "We start with one task, one target region and your existing model. The number is the lift on your own held-out test set. If the synthetic data doesn't move it, you will know by week 10.",
  rows: [
    { label: 'Weeks 1–4', text: 'Target profile, real test set frozen', gate: false },
    { label: 'Gate 1', text: 'Do the synthetic scenes pass the physics checks?', gate: true },
    { label: 'Weeks 5–10', text: 'Generation and controlled training runs', gate: false },
    { label: 'Gate 2', text: 'Go / no-go on measured lift', gate: true },
    { label: 'Weeks 11–12', text: 'Lift report and dataset hand-over', gate: false },
    { label: 'Price', text: site.pilotPrice, gate: false },
  ],
};

export const faq = {
  eyebrow: '06 — FAQ',
  title: 'The questions we would ask too.',
  items: [
    {
      q: 'Does synthetic data replace real data?',
      a: 'No. It complements it. Your real data teaches the model what the world looks like; synthetic data fills the places, sensors and events your real data doesn\'t reach. A real, held-out test set always decides.',
    },
    {
      q: 'How do you know a synthetic image is realistic?',
      a: "Looking real is not enough. We compare band statistics, radar speckle and viewing geometry with real acquisitions from the same sensor, and drop images that fail. The final test is always the effect on your model's real-world score.",
    },
    {
      q: 'Which sensors do you support?',
      a: 'We start with Sentinel-2-like optical and Sentinel-1-like SAR data. Other sensors, including commercial very-high-resolution imagery, on request.',
    },
    {
      q: 'What do you need from us?',
      a: 'The task, your current training data or model, unlabelled imagery from the target domain, and a small real test set there. If your data cannot leave your environment, we can run the pipeline inside it.',
    },
    {
      q: 'Is it all diffusion models?',
      a: 'No. We test diffusion-based generation against simpler, knowledge-based insertion of real objects into real scenes. Whichever lifts your score more, at lower cost, is what you get.',
    },
    {
      q: "What if it doesn't work for our case?",
      a: "Then the pilot says so early. Gate 1 checks the data's quality, Gate 2 checks the lift. Either way you keep the evaluation and a clear picture of your model's domain gap.",
    },
    {
      q: 'Who owns the generated data?',
      a: 'You own the datasets we generate for your project. [CONFIRM LICENSING TERMS]',
    },
  ],
};

export const contact = {
  title: 'Where should your model go next?',
  cta: 'BOOK A MEETING',
};
