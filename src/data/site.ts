// ---------------------------------------------------------------------------
// Everything about the business lives here. Edit this file, then run:
//   npm run build
// ---------------------------------------------------------------------------

export interface Location {
  id: string;
  name: string;
  region: string;
  lines: string[];
  street: string;
  suburb: string;
  state: string;
  mapQuery: string;
  directions: [string, string][];
  phone: string;
  email: string;
  hours: string;
}
export type FormShape = 'rays' | 'blocks' | 'dots' | 'rings' | 'solid';
export interface Service {
  slug: string;
  name: string;
  form: FormShape;
  icon?: string;
  short: string;
}
export interface Specialist {
  id: string;
  name: string;
  role: string;
  short: string;
  roleExplained: string;
  profile: string[];
  focus: string[];
  services: string[];
  biography: string;
  credentials: string[];
  portrait: string;
}
/** A menu entry is either a page, or a group of pages. */
export type NavItem = { label: string; href: string } | { label: string; children: [slug: string, name: string][] };

export const settings = {
  name: 'Dementia Diagnostics',
  url: 'https://dementiadiagnostics.com.au', // web address shown in the brand guidelines

  // Adobe Fonts project ID that includes Halyard Display (for example 'abc1def').
  // While this is empty the site uses Hanken Grotesk, a similar free font, from Google Fonts.
  adobeFontsId: '',

  // Address that receives form submissions as a JSON POST over HTTPS.
  // While this is empty, forms check people's answers but tell them plainly
  // that nothing has been sent.
  formEndpoint: '',

  // Shows the "to be confirmed" notes on the pages.
  // Set to false only once every item in REVIEW.md has been resolved.
  showReviewNotes: false,
};

// Add a clinic by adding another entry. The footer, contact page, appointment
// form and referral form pick it up without any other change.
export const locations: Location[] = [
  {
    id: 'tugun',
    name: 'Tugun',
    region: 'Queensland',
    lines: ['Suite 603, Level 6', 'John Flynn Specialist Suites', '42 Inland Drive, Tugun, QLD, Australia'],
    street: 'Suite 603, Level 6, John Flynn Specialist Suites, 42 Inland Drive',
    suburb: 'Tugun',
    state: 'QLD',
    mapQuery: 'John Flynn Specialist Suites, 42 Inland Drive, Tugun QLD',
    directions: [
      ['Find the building', 'The clinic is in the John Flynn Specialist Suites at 42 Inland Drive, Tugun.'],
      ['Go to Level 6', 'Our rooms are on Level 6 of the building.'],
      ['Look for Suite 603', 'This is the Dementia Diagnostics suite.'],
    ],
    phone: '(07) 5689 4771',
    email: '',
    hours: '',
  },
];

// Add a specialist by adding another entry. Leave biography, credentials and
// portrait empty until approved: the profile shows a labelled space instead.
export const specialists: Specialist[] = [
  {
    id: 'rohit-bansal',
    name: 'Dr.\u00a0Rohit\u00a0Bansal',
    role: 'Geriatrician',
    short: 'Specialist medical care for older people, including memory and thinking.',
    roleExplained:
      'A geriatrician is a specialist doctor for older people. Geriatricians look at how several health conditions, medicines and everyday life affect one another.',
    profile: [
      'Dr Bansal seeks to provide a comprehensive multidisciplinary health care approach for the ageing population, addressing all aspects of acute, sub-acute and rehabilitative care for hospitalised older people and those living in the community.',
      'He endeavours to provide holistic care with an emphasis on open and effective communication with patients and their families, to enhance collaborative decision-making and improve outcomes.',
    ],
    focus: [
      'Dementia \u2014 types, characteristics and behavioural symptoms',
      'Cognitive impairment and delirium',
      'Comprehensive geriatric assessment',
      'Falls and osteoporosis',
      'Polypharmacy in older people',
      'Parkinson\u2019s disease and non-motor symptoms',
    ],
    services: ['high-risk-alzheimers-screening', 'comprehensive-geriatric-assessment'],
    biography:
      'Dr Bansal is a Consultant Physician and Geriatrician with over 20 years of clinical experience. He completed postgraduate training in General Medicine (DNB) in 2007, then moved to Australia to pursue research and further training in geriatrics. He was awarded the Fellowship of the Australasian College of Physicians in Geriatric Medicine (FRACP) in 2017. He has published papers on behavioural disturbances in Alzheimer\u2019s disease and the impact of socioeconomic factors on frailty, and has presented at international conferences. Dr Bansal takes a comprehensive, multidisciplinary approach to care, with an emphasis on open communication and collaborative decision-making with patients and their families.',
    credentials: ['MBBS', 'DNB (General Medicine)', 'FRACP (Geriatric Medicine)', 'Co-founder and consultant geriatrician'],
    portrait: 'dr-rohit-bansal.jpg',
  },
  {
    id: 'rashmi-bansal',
    name: 'Dr.\u00a0Rashmi\u00a0Bansal',
    role: 'Old Age Psychiatrist',
    short: 'Specialist mental health care for older people and those close to them.',
    roleExplained:
      'An old age psychiatrist is a specialist doctor for mental health in later life. This includes mood, anxiety, behaviour and the way they connect with memory and thinking.',
    profile: [
      'Dr Bansal\u2019s focus is on a holistic model of care to promote recovery and enhance health literacy. She endeavours to provide open and effective communication with her patients, families and caregivers as a crucial part of her clinical practice.',
      'She endorses a biopsychosocial approach to diagnosing and treating mental illness and a judicious approach to medications. She offers access to the latest evidence-based practices, including neurostimulation treatments such as Repetitive Transcranial Magnetic Stimulation (rTMS).',
    ],
    focus: [
      'Older adult mental health and cognitive disorders',
      'Dementia screening and assessment',
      'Depression and anxiety in later life',
      'Complex interplay of mood and cognitive disorders',
      'Biopsychosocial approach to mental illness',
      'Neurostimulation \u2014 Repetitive Transcranial Magnetic Stimulation (rTMS)',
    ],
    services: ['old-age-psychiatry', 'capacity-assessment'],
    biography:
      'Dr Bansal is a Consultant Psychiatrist and Psychogeriatrician. She completed her medical training in India, graduating as a gold medallist, and has diverse clinical experience in medicine since 2003. After relocating to Australia she pursued Psychiatry, developing a special interest in the mental health of older adults and the complex interplay of depression, anxiety and cognitive disorders. She has conducted research in somatoform disorders in older adults and is a Fellow of the Royal Australian and New Zealand College of Psychiatrists and a member of the Faculty of Psychiatry of Old Age. She provides outpatient and inpatient services at Robina Private Hospital and visits residential aged care facilities across the Gold Coast.',
    credentials: ['FRANZCP', 'Fellow, Royal Australian and New Zealand College of Psychiatrists', 'Member, Faculty of Psychiatry of Old Age', 'Co-founder and consultant psychiatrist'],
    portrait: 'dr-rashmi-bansal.jpg',
  },
];

export const services: Service[] = [
  {
    slug: 'high-risk-alzheimers-screening',
    name: 'High-Risk Alzheimer’s Screening',
    form: 'rays',
    icon: 'icon-assess',
    short: 'For people with a higher chance of Alzheimer’s disease, or early concerns about memory.',
  },
  {
    slug: 'comprehensive-geriatric-assessment',
    name: 'Comprehensive Geriatric Assessment',
    form: 'blocks',
    icon: 'icon-checklist',
    short: 'A whole-person review of health, thinking, medicines, mobility and daily life.',
  },
  {
    slug: 'old-age-psychiatry',
    name: 'Old Age Psychiatry',
    form: 'dots',
    icon: 'icon-mind-heart',
    short: 'Specialist care for mood, anxiety, behaviour and mental health in later life.',
  },
  {
    slug: 'anti-amyloid-therapy',
    name: 'Anti-Amyloid Therapy for Alzheimer’s',
    form: 'rings',
    icon: 'icon-therapy',
    short: 'Assessment of whether this treatment may suit someone with early Alzheimer’s disease.',
  },
  {
    slug: 'capacity-assessment',
    name: 'Capacity Assessment',
    form: 'solid',
    icon: 'icon-decision',
    short: 'A careful look at whether a person can make a particular decision at a particular time.',
  },
];

export const nav: NavItem[] = [
  { label: 'Home', href: 'index' },
  {
    label: 'I am a Patient',
    children: [
      ['patient-information', 'Patient Information'],
      ['book-an-appointment', 'Book an Appointment'],
    ],
  },
  {
    label: 'I am a GP',
    children: [
      ['gp-overview', 'GP Overview'],
      ['refer-a-patient', 'Refer a Patient'],
      ['referral-criteria', 'Referral Criteria'],
      ['request-an-econsult', 'Request an eConsult'],
    ],
  },
  { label: 'Our Services', children: services.map((s) => [s.slug, s.name]) },
  { label: 'About Us', href: 'about-us' },
  { label: 'Contact Us', href: 'contact-us' },
];

/** Names use non-breaking spaces so they never split across two lines. Labels read by software use ordinary spaces. */
export const plainText = (text: string) => text.replaceAll('\u00a0', ' ');
export const mapLink = (l: Location) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.mapQuery)}`;
