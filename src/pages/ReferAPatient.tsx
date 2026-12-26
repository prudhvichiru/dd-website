import { Hero, HeroPanel, Split, Band } from '../components/Sections';
import { Link } from '../components/Links';
import { List, Steps, Note } from '../components/Content';
import { EnquiryForm, ConsentText } from '../components/EnquiryForm';
import { services } from '../data/site';
import { gpFields } from '../data/gpFields';

export function ReferAPatient() {
  return (
    <>
      <Hero
        tone="pale"
        crumb="I am a GP"
        title={
          <h1>
            <strong>Refer a patient</strong>
          </h1>
        }
        lead="A clear referral helps us book the right specialist, for the right length of time, the first time."
        actions={
          <>
            <a className="btn btn-primary" href="#referral-form">
              Go to the referral form
            </a>
            <Link to="referral-criteria">Check the criteria first</Link>
          </>
        }
        cls="hero-with-panel"
        art={
          <HeroPanel
            title="On this page"
            items={[
              <a href="#who">Who can be referred</a>,
              <a href="#include">What to include</a>,
              <a href="#after">What happens after you refer</a>,
              <a href="#referral-form">Referral form</a>,
            ]}
          />
        }
      />
      <Split title="Who can be referred" id="who">
        <p>
          We accept referral enquiries for older adults with concerns about cognition, complex health needs, mental health or
          decision-making capacity. We can also consider younger people with suspected dementia.
        </p>
        <p>
          If you are unsure whether a patient fits, send an <Link to="request-an-econsult">eConsult</Link> or{' '}
          <Link to="contact-us">ask the clinic</Link> first.
        </p>
        <Note kind="clinical">Age range, any groups the clinic does not see, and the area the clinic accepts referrals from.</Note>
      </Split>
      <Split
        title="What to include"
        tone="grey"
        id="include"
        intro="Send what you already have. Missing results should not stop you from making contact."
      >
        <div className="cols">
          <div>
            <h3>About the patient</h3>
            <List
              items={[
                'Full name, date of birth and contact details',
                'A support person, if the patient agrees',
                'Interpreter, hearing, vision or mobility needs',
                'Any substitute decision-maker or enduring power of attorney',
              ]}
            />
          </div>
          <div>
            <h3>Clinical history</h3>
            <List
              items={[
                'The main change, when it began and how fast it has progressed',
                'Effect on daily tasks, driving, medicines and safety',
                'Past medical and mental health history',
                'Falls, sleep, alcohol use and recent hospital stays',
                'Current medicines and allergies',
              ]}
            />
          </div>
          <div>
            <h3>Assessments and results</h3>
            <List
              items={[
                'Cognitive tests, with scores and dates',
                'Mood screening, if done',
                'Recent blood tests',
                'CT, MRI or PET reports',
                'Letters from other specialists',
              ]}
            />
          </div>
          <div>
            <h3>The question</h3>
            <List
              items={[
                'What you would like the specialist to answer',
                'Whether the patient and family know about the referral',
                'Current risks, and any date that matters',
              ]}
            />
          </div>
        </div>
        <Note kind="clinical">Which blood tests or scans the specialists would like to see before the first appointment.</Note>
      </Split>
      <Split title="What happens after you refer" id="after">
        <Steps
          items={[
            ['We review the information', 'We may contact you if something important is missing or a different service would suit better.'],
            [
              'We arrange the appointment',
              'We contact the patient or their nominated person to offer a face-to-face appointment, or telehealth where suitable.',
            ],
            ['We report back', 'You receive a letter after the assessment. It sets out our findings and the suggested plan.'],
          ]}
        />
        <Note kind="clinic">Expected waiting times, how urgent referrals are prioritised, and when letters are sent.</Note>
      </Split>
      <Band tone="pale">
        <div className="form-layout">
          <div>
            <h2 id="referral-form">Referral form</h2>
            <p className="measure">This form starts the referral. It does not replace a signed referral letter.</p>
            <EnquiryForm
              id="referral"
              submit="Send referral enquiry"
              sent="Thank you. Your referral enquiry has been sent to Dementia Diagnostics. Please keep a copy of your referral letter on the patient’s file."
              sections={[
                {
                  title: 'Referring GP',
                  clinic: true,
                  fields: [...gpFields, { name: 'Provider number', label: 'Provider number', half: true }],
                },
                {
                  title: 'Patient',
                  fields: [
                    {
                      name: 'Patient full name',
                      label: 'Full name',
                      required: true,
                      auto: 'off',
                      half: true,
                      error: 'Enter the patient’s full name.',
                    },
                    {
                      name: 'Patient date of birth',
                      label: 'Date of birth',
                      required: true,
                      half: true,
                      mode: 'numeric',
                      hint: 'For example, 23/04/1948',
                      pattern: '\\d{1,2}[\\/.\\-]\\d{1,2}[\\/.\\-]\\d{4}',
                      error: 'Enter the date of birth as day, month, year. For example, 23/04/1948.',
                    },
                    {
                      name: 'Patient phone',
                      label: 'Phone number',
                      type: 'tel',
                      required: true,
                      auto: 'off',
                      half: true,
                      pattern: '[0-9 +\\(\\)\\-]{8,}',
                      error: 'Enter a phone number with at least 8 digits.',
                    },
                    { name: 'Support person', label: 'Support person and phone number', auto: 'off', half: true },
                  ],
                },
                {
                  title: 'Referral',
                  fields: [
                    {
                      name: 'Service requested',
                      label: 'Service',
                      type: 'select',
                      required: true,
                      error: 'Choose a service, or ask us to advise.',
                      options: ['Please advise', ...services.map((s) => s.name)],
                    },
                    {
                      name: 'Preferred appointment',
                      label: 'Appointment type',
                      type: 'radio',
                      required: true,
                      error: 'Choose an appointment type.',
                      options: ['Face-to-face', 'Telehealth, if suitable', 'No preference'],
                    },
                    {
                      name: 'Reason for referral',
                      label: 'Reason for referral, and your question',
                      type: 'area',
                      required: true,
                      rows: 6,
                      error: 'Tell us why you are referring this patient.',
                    },
                    { name: 'Relevant history', label: 'Relevant history and current medicines', type: 'area', rows: 6 },
                    { name: 'Cognitive tests', label: 'Cognitive test results', hint: 'Name of test, score and date.' },
                    {
                      name: 'Risks',
                      label: 'Current risks or important dates',
                      type: 'area',
                      rows: 3,
                      hint: 'If someone is in immediate danger, do not use this form. Call 000.',
                    },
                    {
                      name: 'Documents available',
                      label: 'Documents you can send',
                      type: 'checks',
                      options: ['Signed referral letter', 'Blood test results', 'Imaging reports', 'Specialist letters', 'Medicines list'],
                    },
                  ],
                },
                {
                  title: 'Consent',
                  fields: [
                    {
                      name: 'Patient consent',
                      type: 'consent',
                      label: 'The patient, or their legal decision-maker, has agreed to this referral and to sharing this information.',
                      error: 'Confirm that the patient or their decision-maker has agreed.',
                    },
                    {
                      name: 'Privacy consent',
                      type: 'consent',
                      label: <ConsentText what="process this referral" />,
                      error: 'Tick the box to agree before you send the referral.',
                    },
                  ],
                },
              ]}
            />
          </div>
          <aside className="form-aside">
            <h2>Sending documents</h2>
            <p>Tick the documents you have. The clinic will tell you how to send them securely.</p>
            <Note kind="clinic">Secure messaging details, referral email or fax, and whether documents can be uploaded here.</Note>
            <h2>Need advice only?</h2>
            <p>If the patient does not need to be seen, an eConsult may be enough.</p>
            <p>
              <Link to="request-an-econsult">Request an eConsult</Link>
            </p>
          </aside>
        </div>
      </Band>
    </>
  );
}
