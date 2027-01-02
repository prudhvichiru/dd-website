import { Headline, Hero, Split, Band, NextStep } from '../components/Sections';
import { Link, Button } from '../components/Links';
import { List, Rows, Steps, Address, Note } from '../components/Content';
import { Duo } from '../components/Shapes';
import { services, specialists, locations } from '../data/site';

export function GpOverview() {
  return (
    <>
      <Hero
        tone="dark"
        crumb="I am a GP"
        title={<Headline first="You know your patient." second="We add the specialist view." />}
        lead="Refer for assessment by a geriatrician or old age psychiatrist, or ask a general clinical question through an eConsult."
        art={<Duo name="blocks" photo="step-specialist" ext="png" alt="GP specialist consultation" pos="50% 25%" />}
      />
      <Band>
        <h2 className="big">Two ways to work with us</h2>
        <div className="paths two-ways">
          <div className="path light">
            <h3>Refer a patient</h3>
            <p>
              <strong>Choose this when</strong> the patient needs to be assessed, diagnosed or reviewed by a specialist.
            </p>
            <List
              items={[
                'The specialist sees the patient',
                'You send a referral letter and relevant results',
                'We write back to you with findings and recommendations',
              ]}
              cls="plain"
            />
            <Button to="refer-a-patient" kind="dark">
              Refer a patient
            </Button>
          </div>
          <div className="path pale">
            <h3>Request an eConsult</h3>
            <p>
              <strong>Choose this when</strong> you have a general question and plan to keep managing the patient yourself.
            </p>
            <List
              items={[
                'The specialist does not see the patient',
                'You send a focused question, without identifying details',
                'The reply comes to you by email',
              ]}
              cls="plain"
            />
            <Button to="request-an-econsult" kind="dark">
              Request an eConsult
            </Button>
          </div>
        </div>
      </Band>
      <Split title="When to consider a referral" tone="grey">
        <p className="large">
          Consider a referral when the cause is unclear, the picture is complex, or a diagnosis would change what happens next.
        </p>
        <List
          items={[
            'Memory, thinking or behaviour is changing',
            'Depression, anxiety or psychosis is new or persistent in an older person',
            'Several conditions and medicines are interacting',
            'A decision depends on whether the person has capacity',
            'A patient with early Alzheimer’s disease is asking about treatment',
          ]}
        />
        <p>
          <Link to="referral-criteria">See the referral criteria in detail</Link>
        </p>
      </Split>
      <Split title="What our specialists cover">
        <Rows
          items={specialists.map((s) => [
            <>
              {s.name}
              <br />
              <small>{s.role}</small>
            </>,
            <ul className="link-list">
              {services
                .filter((v) => s.services.includes(v.slug))
                .map((v) => (
                  <li key={v.slug}>
                    <Link to={v.slug}>{v.name}</Link>
                  </li>
                ))}
              {s.id === 'rohit-bansal' ? (
                <>
                  <li>
                    <Link to="anti-amyloid-therapy">Anti-Amyloid Therapy for Alzheimer’s</Link>
                  </li>
                </>
              ) : null}
            </ul>,
          ])}
        />
        <Note kind="clinical">Which specialist leads each service.</Note>
      </Split>
      <Split title="How the referral pathway works" tone="pale">
        <Steps
          items={[
            ['You refer', 'Send a referral letter with the history, medicines and results you have.'],
            ['We review', 'The clinic checks that the referral fits our services and whether anything is missing.'],
            ['We contact the patient', 'We arrange a suitable appointment directly with the patient, or the person they have chosen.'],
            ['We write to you', 'After the assessment, we share findings, recommendations and who will do what.'],
          ]}
        />
      </Split>
      <Split title="What is useful to send">
        <p>
          The three things that help most are <strong>what has changed</strong>, <strong>over what time</strong> and{' '}
          <strong>what you would like us to answer</strong>. Medicines, cognitive test results, blood tests and any brain imaging reports
          are also valuable.
        </p>
        <p>
          <Link to="refer-a-patient#include">See the full referral checklist</Link>
        </p>
      </Split>
      <NextStep
        title="Contacting the clinic"
        items={[
          [
            'General questions',
            'For questions about our services or a referral you have already sent, use the contact form.',
            <Link to="contact-us">Contact the clinic</Link>,
          ],
          ['By post or in person', <Address location={locations[0]} />, ''],
        ]}
      />
    </>
  );
}
