import type { Field } from '../components/EnquiryForm';

/** Questions about the GP, shared by the referral and eConsult forms. */
export const gpFields: Field[] = [
  { name: 'GP name', label: 'Your name', required: true, auto: 'name', half: true, error: 'Enter your name.' },
  { name: 'Practice', label: 'Practice name', required: true, auto: 'organization', half: true, error: 'Enter your practice name.' },
  {
    name: 'GP email',
    label: 'Email address',
    type: 'email',
    required: true,
    auto: 'email',
    half: true,
    error: 'Enter an email address like name@example.com.',
  },
  {
    name: 'GP phone',
    label: 'Phone number',
    type: 'tel',
    required: true,
    auto: 'tel',
    half: true,
    pattern: '[0-9 +\\(\\)\\-]{8,}',
    error: 'Enter a phone number with at least 8 digits.',
  },
];
