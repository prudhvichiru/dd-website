import { Headline, Hero, Split, Band, NextStep } from '../components/Sections';
import { Link, Button, PrintButton } from '../components/Links';
import { Rows, Steps, Faqs, Note } from '../components/Content';
import { Svg, Duo, Framed, BrandForm } from '../components/Shapes';

const signs = [
  ['memory', 'Memory loss and repetition'],
  ['tasks', 'Trouble completing familiar tasks'],
  ['place', 'Confusion about time and place'],
  ['language', 'Problems with language'],
  ['thinking', 'Problems with abstract thinking'],
];
const prepare = [
  'Your referral letter, if you have one',
  'A list of every medicine you take, including vitamins and anything bought without a prescription',
  'Results of recent blood tests or scans, or where they were done',
  'Names of your GP and any other specialists you see',
  'Notes about what has changed, when it began and how it affects daily life',
  'Your glasses, hearing aids and anything else that helps you see, hear or move',
  'Questions you would like to ask',
];

export function PatientInformation() {
  return (
    <>
      <Hero
        tone="light"
        crumb="I am a Patient"
        title={<Headline first="Making sense of symptoms." second="Seeing the whole person." />}
        lead="Noticing a change can be worrying. An assessment can help explain what is happening, and what can be done next."
        actions={
          <Button to="book-an-appointment" kind="dark">
            Book an appointment
          </Button>
        }
        art={
          <Duo name="dots" photo="walking" alt="Two women walking on a beach with their arms around each other, smiling." pos="30% 60%" />
        }
      />
      <Split title="Who we support" cls="showcase" art={<BrandForm name="dots" />}>
        <p className="large">
          We support older people with concerns about memory, thinking, mood or behaviour, and the people who care about them.
        </p>
        <p>
          You do not need to have a diagnosis. You do not need to be certain that something is wrong. Some people come because they have
          noticed a change in themselves. Others come because a partner, son, daughter or friend is concerned.
        </p>
        <p>
          Younger people can also have changes in memory and thinking. If you are not sure whether our clinic is right for you,{' '}
          <Link to="contact-us">please ask us</Link>.
        </p>
      </Split>
      <Band tone="pale">
        <div className="signs-head">
          <h2>When an assessment may help</h2>
          <p>
            Everyone forgets things sometimes. It may be worth seeking advice when a change is new, is getting worse or affects daily life.
          </p>
        </div>
        <ul className="signs">
          {signs.map(([i, t]) => (
            <li key={i}>
              <Svg name={'icon-' + i} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="measure">
          Changes in mood, personality, judgement or interest in usual activities can matter too. These signs do not always mean dementia.
          Poor sleep, low mood, infection, medicines and other health conditions can cause similar changes, and some can be treated.
        </p>
        <p className="callout">
          <strong>Get urgent help for sudden changes.</strong> Sudden confusion, weakness, trouble speaking or severe drowsiness needs
          medical care straight away. Call <a href="tel:000">000</a>.
        </p>
      </Band>
      <Split
        title="What to expect"
        intro="You can pause, ask questions or take a break at any time. You are welcome to bring someone with you."
      >
        <Steps
          items={[
            [
              'We listen to your story',
              'The specialist asks what you have noticed, how you are feeling and what matters to you. If you agree, they may also speak with someone who knows you well.',
            ],
            [
              'We look at the whole picture',
              'This may include your medical history, medicines, mood, sleep and daily life. You may be asked to do some short memory and thinking tasks.',
            ],
            [
              'We talk about what we found',
              'The specialist explains their view in plain language. Sometimes more tests or another visit are needed before there is a clear answer.',
            ],
            [
              'We agree on next steps',
              'You will know what is being recommended and why. With your consent, we write to your GP so that your care stays connected.',
            ],
          ]}
        />
      </Split>
      <Split title="Appointment options" tone="grey">
        <Rows
          items={[
            ['Face-to-face', <p>You see the specialist at our Tugun clinic. This allows for a physical examination when one is needed.</p>],
            [
              'Telehealth',
              <p>
                You speak with the specialist by video or phone, where this is available and suitable. Some assessments need to be done in
                person.
              </p>,
            ],
          ]}
        />
        <Note kind="clinic">
          Which appointments are offered by telehealth, how long appointments take, fees and rebates, and whether a referral is always needed.
        </Note>
      </Split>
      <Split
        title="How to prepare"
        id="prepare"
        intro="These things help the specialist understand your health. This checklist stays on your screen only. It is not saved or sent."
      >
        <fieldset className="checklist">
          <legend>Tick items off as you gather them</legend>
          {prepare.map((p, i) => (
            <label key={p} className="option">
              <input type="checkbox" id={`prep-${i}`} />
              <span>{p}</span>
            </label>
          ))}
        </fieldset>
        <p className="actions no-print">
          <PrintButton />
        </p>
        <p>Do not worry if you cannot find everything. Bring what you have.</p>
      </Split>
      <Band id="supporting">
        <div className="media reverse">
          <Framed
            photo="beach-bench"
            alt="An older person and a younger woman sitting close together on a bench, looking out to sea."
            pos="78% 50%"
          />
          <div>
            <h2>If you are supporting someone</h2>
            <p>
              It can be hard to raise a concern with someone you love. Choose a calm moment. Talk about what you have noticed, rather than
              what you think it means. You might offer to go along with them.
            </p>
            <p>
              You can contact us on another person’s behalf. We will need their agreement before we discuss their health with you, unless
              you are legally able to act for them.
            </p>
            <p>
              The National Dementia Helpline offers free, confidential support to families and carers on{' '}
              <a href="tel:1800100500">1800 100 500</a>.
            </p>
          </div>
        </div>
      </Band>
      <Split title="Common questions" tone="grey">
        <Faqs
          items={[
            [
              'Is memory loss always dementia?',
              <p>
                No. Stress, poor sleep, low mood, medicines and other health conditions can all affect memory. An assessment helps find out
                what is behind the change.
              </p>,
            ],
            [
              'Will I get a diagnosis at the first visit?',
              <p>
                Sometimes, but not always. Your specialist may need more test results, or may want to see you again. They will tell you what
                is still unknown and what happens next.
              </p>,
            ],
            [
              'Will I have to stop driving?',
              <p>
                An assessment does not automatically mean you must stop. If there is a concern about safety, your specialist will talk it
                through with you and explain what is required.
              </p>,
            ],
            [
              'What if my family member does not want to come?',
              <p>
                This is common. Try to listen to what worries them, and suggest a general health check with their GP as a first step. You
                can also call the National Dementia Helpline on <a href="tel:1800100500">1800 100 500</a> for advice.
              </p>,
            ],
            [
              'Who will see my results?',
              <p>
                You will. With your consent, we also write to your GP and others involved in your care. Our{' '}
                <Link to="privacy-policy">Privacy Policy</Link> explains more.
              </p>,
            ],
          ]}
        />
        <Note kind="clinical">The answers to these common questions, including driving and who receives results.</Note>
      </Split>
      <NextStep
        title="Arranging an appointment"
        items={[
          [
            'Talk with your GP',
            'Your GP can check for common causes and write a referral. Medicare rebates for specialist appointments generally depend on a valid referral.',
            <Link to="referral-criteria">What GPs look for</Link>,
          ],
          [
            'Send us an enquiry',
            'Tell us what you need and how to reach you. We will contact you to talk about the next step.',
            <Button to="book-an-appointment">Book an appointment</Button>,
          ],
        ]}
      />
    </>
  );
}
