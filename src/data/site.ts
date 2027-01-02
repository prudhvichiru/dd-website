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
  showReviewNotes: true,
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
      'Dr.\u00a0Rohit\u00a0Bansal is the geriatrician at Dementia Diagnostics. The role brings together memory and thinking, physical health, medicines, mobility and daily life.',
      'That wide view matters in a cognitive assessment. A change in memory can have more than one cause, and some causes have nothing to do with dementia.',
    ],
    focus: ['Cognitive and dementia assessment', 'Comprehensive geriatric assessment', 'Complex health needs in later life'],
    services: ['high-risk-alzheimers-screening', 'comprehensive-geriatric-assessment'],
    biography: '',
    credentials: [],
    portrait: '',
  },
  {
    id: 'rashmi-bansal',
    name: 'Dr.\u00a0Rashmi\u00a0Bansal',
    role: 'Old Age Psychiatrist',
    short: 'Specialist mental health care for older people and those close to them.',
    roleExplained:
      'An old age psychiatrist is a specialist doctor for mental health in later life. This includes mood, anxiety, behaviour and the way they connect with memory and thinking.',
    profile: [
      'Dr.\u00a0Rashmi\u00a0Bansal is the old age psychiatrist at Dementia Diagnostics. Her role is to understand how a person is feeling, thinking and coping, and what may be behind a change.',
      'Low mood, anxiety and changes in behaviour can look like dementia, or happen alongside it. Her assessment helps tell these apart, so that support fits the person.',
    ],
    focus: [
      'Mood, anxiety and psychosis in later life',
      'Changes in behaviour linked with dementia',
      'Mental health and cognition together',
    ],
    services: ['old-age-psychiatry', 'capacity-assessment'],
    biography: '',
    credentials: [],
    portrait: '',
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
