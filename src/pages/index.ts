import type { ComponentType } from 'react';
import { Home } from './Home';
import { PatientInformation } from './PatientInformation';
import { BookAnAppointment } from './BookAnAppointment';
import { GpOverview } from './GpOverview';
import { ReferAPatient } from './ReferAPatient';
import { ReferralCriteria } from './ReferralCriteria';
import { RequestAnEconsult } from './RequestAnEconsult';
import { HighRiskAlzheimersScreening } from './HighRiskAlzheimersScreening';
import { ComprehensiveGeriatricAssessment } from './ComprehensiveGeriatricAssessment';
import { OldAgePsychiatry } from './OldAgePsychiatry';
import { AntiAmyloidTherapy } from './AntiAmyloidTherapy';
import { CapacityAssessment } from './CapacityAssessment';
import { AboutUs } from './AboutUs';
import { ContactUs } from './ContactUs';
import { PrivacyPolicy } from './PrivacyPolicy';
import { TermsOfUse } from './TermsOfUse';

export interface Page {
  slug: string;
  title: string;
  desc: string;
  Component: ComponentType;
}

/** Every page on the website. The slug is its address: 'about-us' is about-us.html. */
export const pages: Page[] = [
  {
    slug: 'index',
    title: 'Home',
    desc: 'Specialist assessment, diagnosis and support for dementia, memory and mental health in later life. Face-to-face in Tugun, Queensland, with telehealth where available.',
    Component: Home,
  },
  {
    slug: 'patient-information',
    title: 'Patient Information',
    desc: 'When a cognitive assessment may help, what happens at a specialist appointment, and how patients and families can prepare.',
    Component: PatientInformation,
  },
  {
    slug: 'book-an-appointment',
    title: 'Book an Appointment',
    desc: 'Send an appointment enquiry to Dementia Diagnostics for a face-to-face or telehealth specialist appointment.',
    Component: BookAnAppointment,
  },
  {
    slug: 'gp-overview',
    title: 'GP Overview',
    desc: 'How general practitioners can refer a patient or request an eConsult with Dementia Diagnostics in Tugun, Queensland.',
    Component: GpOverview,
  },
  {
    slug: 'refer-a-patient',
    title: 'Refer a Patient',
    desc: 'What to include in a referral to Dementia Diagnostics, how to send it and what happens next.',
    Component: ReferAPatient,
  },
  {
    slug: 'referral-criteria',
    title: 'Referral Criteria',
    desc: 'Reasons to refer to Dementia Diagnostics: cognitive concerns, suspected dementia, Alzheimer’s disease, complex geriatric care, psychiatry, capacity and anti-amyloid therapy.',
    Component: ReferralCriteria,
  },
  {
    slug: 'request-an-econsult',
    title: 'Request an eConsult',
    desc: 'GPs can ask Dementia Diagnostics for general specialist advice by email about dementia, geriatric medicine and mental health in later life.',
    Component: RequestAnEconsult,
  },
  {
    slug: 'high-risk-alzheimers-screening',
    title: 'High-Risk Alzheimer’s Screening',
    desc: 'Specialist screening for people with a higher chance of Alzheimer’s disease: who may benefit, what is involved and what happens next.',
    Component: HighRiskAlzheimersScreening,
  },
  {
    slug: 'comprehensive-geriatric-assessment',
    title: 'Comprehensive Geriatric Assessment',
    desc: 'A whole-person specialist assessment for older adults, covering health, thinking, medicines, mobility, mood and daily life.',
    Component: ComprehensiveGeriatricAssessment,
  },
  {
    slug: 'old-age-psychiatry',
    title: 'Old Age Psychiatry',
    desc: 'Specialist mental health assessment and care for older adults, including depression, anxiety, psychosis and behaviour changes linked with dementia.',
    Component: OldAgePsychiatry,
  },
  {
    slug: 'anti-amyloid-therapy',
    title: 'Anti-Amyloid Therapy for Alzheimer’s',
    desc: 'General information about anti-amyloid therapy for early Alzheimer’s disease, and why specialist assessment and monitoring are essential.',
    Component: AntiAmyloidTherapy,
  },
  {
    slug: 'capacity-assessment',
    title: 'Capacity Assessment',
    desc: 'What a decision-making capacity assessment is, when a specialist opinion may help and how to enquire.',
    Component: CapacityAssessment,
  },
  {
    slug: 'about-us',
    title: 'About Us',
    desc: 'Dementia Diagnostics is a specialist cognitive and geriatric clinic in Tugun, Queensland, with a geriatrician and an old age psychiatrist.',
    Component: AboutUs,
  },
  {
    slug: 'contact-us',
    title: 'Contact Us',
    desc: 'Contact Dementia Diagnostics or find our clinic at Suite 603, Level 6, John Flynn Specialist Suites, 42 Inland Drive, Tugun, Queensland.',
    Component: ContactUs,
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    desc: 'How Dementia Diagnostics handles personal and health information. Draft for legal approval.',
    Component: PrivacyPolicy,
  },
  {
    slug: 'terms-of-use',
    title: 'Terms of Use',
    desc: 'Terms for using the Dementia Diagnostics website, including the medical information disclaimer. Draft for legal approval.',
    Component: TermsOfUse,
  },
];
