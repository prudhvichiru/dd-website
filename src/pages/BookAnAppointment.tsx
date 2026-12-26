import { Hero, Band } from '../components/Sections';
import { Link } from '../components/Links';
import { Note } from '../components/Content';
import { EnquiryForm, ConsentText } from '../components/EnquiryForm';
import { services } from '../data/site';

export function BookAnAppointment() {
  return (
    <>
      <Hero
        tone="pale"
        crumb="I am a Patient"
        cls="hero-short"
        title={
          <h1>
            <strong>Book an appointment</strong>
          </h1>
        }
        lead="Answer a few questions, one step at a time. You can fill this in for yourself or for someone you support."
      />
      <Band>
        <div className="form-layout">
          <div>
            <h2 className="vh">Appointment enquiry form</h2>
            <EnquiryForm
              id="booking"
              stepped
              submit="Send appointment enquiry"
              sent="Thank you. Your enquiry has been sent to Dementia Diagnostics. This is not a confirmed appointment. The clinic will contact you using the details you gave."
              sections={[
                {
                  short: 'Appointment',
                  title: 'What kind of appointment would you like?',
                  clinic: true,
                  fields: [
                    {
                      name: 'Appointment type',
                      label: 'How would you like to be seen?',
                      type: 'radio',
                      cards: true,
                      required: true,
                      error: 'Choose face-to-face, telehealth or not sure.',
                      options: [
                        ['Face-to-face', 'At our clinic in Tugun'],
                        ['Telehealth', 'By video or phone, where available'],
                        ['I am not sure', 'We can talk it through with you'],
                      ],
                    },
                    {
                      name: 'Service',
                      label: 'Which service are you interested in?',
                      type: 'select',
                      hint: 'It is fine if you do not know.',
                      options: ['I am not sure', ...services.map((s) => s.name)],
                    },
                  ],
                },
                {
                  short: 'Contact details',
                  title: 'Who is the appointment for?',
                  fields: [
                    {
                      name: 'Enquiry made by',
                      label: 'I am filling this in for',
                      type: 'radio',
                      required: true,
                      error: 'Tell us who this enquiry is for.',
                      options: ['Myself', 'Someone else'],
                    },
                    {
                      name: 'Your name',
                      label: 'Your name',
                      required: true,
                      auto: 'off',
                      half: true,
                      when: 'Enquiry made by=Someone else',
                      error: 'Enter your name.',
                    },
                    {
                      name: 'Relationship to patient',
                      label: 'Your relationship to the patient',
                      required: true,
                      half: true,
                      when: 'Enquiry made by=Someone else',
                      error: 'Tell us your relationship to the patient.',
                    },
                    {
                      name: 'Patient agreement',
                      label: 'Does the patient know about this enquiry?',
                      type: 'radio',
                      required: true,
                      when: 'Enquiry made by=Someone else',
                      error: 'Tell us whether the patient knows about this enquiry.',
                      options: ['Yes, and they agree', 'Not yet', 'I am legally able to act for them'],
                    },
                    {
                      name: 'Patient full name',
                      label: 'Patient’s full name',
                      required: true,
                      auto: 'name',
                      half: true,
                      error: 'Enter the patient’s full name.',
                    },
                    {
                      name: 'Patient date of birth',
                      label: 'Patient’s date of birth',
                      required: true,
                      half: true,
                      mode: 'numeric',
                      hint: 'For example, 23/04/1948',
                      pattern: '\\d{1,2}[\\/.\\-]\\d{1,2}[\\/.\\-]\\d{4}',
                      error: 'Enter the date of birth as day, month, year. For example, 23/04/1948.',
                    },
                    {
                      name: 'Phone',
                      label: 'Best phone number',
                      type: 'tel',
                      required: true,
                      auto: 'tel',
                      half: true,
                      pattern: '[0-9 +\\(\\)\\-]{8,}',
                      error: 'Enter a phone number with at least 8 digits.',
                    },
                    {
                      name: 'Email',
                      label: 'Email address',
                      type: 'email',
                      auto: 'email',
                      half: true,
                      error: 'Enter an email address like name@example.com.',
                    },
                    { name: 'Suburb and state', label: 'Suburb and state', auto: 'off', half: true },
                    {
                      name: 'Best way to contact',
                      label: 'How should we contact you?',
                      type: 'select',
                      half: true,
                      options: ['Phone', 'Email', 'Either is fine'],
                    },
                  ],
                },
                {
                  short: 'Reason',
                  title: 'What would you like help with?',
                  fields: [
                    {
                      name: 'Main concerns',
                      label: 'What is the appointment about?',
                      type: 'checks',
                      required: true,
                      hint: 'Tick all that apply.',
                      error: 'Tick at least one reason.',
                      options: [
                        'Memory or thinking',
                        'Mood, anxiety or behaviour',
                        'General health in later life',
                        'A decision-making (capacity) assessment',
                        'Treatment for diagnosed Alzheimer’s disease',
                        'Something else',
                      ],
                    },
                    {
                      name: 'More about the reason',
                      label: 'Is there anything you would like to tell us?',
                      type: 'area',
                      hint: 'A sentence or two is enough. You can share more at the appointment.',
                    },
                    {
                      name: 'Referral',
                      label: 'Do you have a referral from a GP?',
                      type: 'radio',
                      required: true,
                      error: 'Choose the answer that fits best.',
                      options: ['Yes', 'My GP is sending one', 'Not yet'],
                    },
                    { name: 'GP and practice', label: 'GP’s name and practice', auto: 'off' },
                    {
                      name: 'Preferred days or times',
                      label: 'Days or times that suit you',
                      hint: 'This helps us plan. It does not hold a time for you.',
                    },
                    {
                      name: 'Support needs',
                      label: 'Is there anything that would make the visit easier?',
                      hint: 'For example, an interpreter, wheelchair access or help with hearing.',
                    },
                  ],
                },
                {
                  short: 'Check and send',
                  title: 'Check your answers',
                  intro: 'Go back if you need to change anything.',
                  summary: true,
                  fields: [
                    {
                      name: 'Consent',
                      type: 'consent',
                      label: <ConsentText what="respond to this enquiry" />,
                      error: 'Tick the box to agree before you send your enquiry.',
                    },
                  ],
                },
              ]}
            />
          </div>
          <aside className="form-aside">
            <h2>What happens next</h2>
            <p>The clinic reads your enquiry and contacts you to talk about a suitable appointment.</p>
            <p>
              <strong>Sending this form does not confirm an appointment.</strong>
            </p>
            <h2>Before you start</h2>
            <p>You will need the patient’s date of birth and a phone number. Please do not include Medicare, bank or card numbers.</p>
            <p>
              <Link to="patient-information#prepare">How to prepare for the appointment</Link>
            </p>
            <h2>If it is urgent</h2>
            <p>
              Do not use this form. Call <a href="tel:000">000</a> in an emergency, or see your GP.
            </p>
            <Note kind="clinic">Appointment times, fees and how soon the clinic replies to enquiries.</Note>
          </aside>
        </div>
      </Band>
    </>
  );
}
