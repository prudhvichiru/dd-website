import { Hero, Split, Band, HowToEnquire } from '../components/Sections';
import { Link, Button } from '../components/Links';
import { List, Rows, Steps, Note } from '../components/Content';
import { BrandForm } from '../components/Shapes';

export function AntiAmyloidTherapy() {
  return (
    <>
      <Hero
        tone="dark"
        crumb="Our Services"
        title={
          <h1>
            <strong>Anti-Amyloid Therapy for Alzheimer’s</strong>
          </h1>
        }
        lead="A newer type of treatment for some people with early Alzheimer’s disease. It is not suitable for everyone, so careful assessment comes first."
        actions={<Button to="book-an-appointment">Ask about an assessment</Button>}
        cls="hero-crop"
        art={
          <>
            <BrandForm name="rings" />
            <BrandForm name="rings" />
          </>
        }
      />
      <Split title="What it is">
        <p className="large">
          Amyloid is a protein that can build up in the brain. This build-up is one of the main changes seen in Alzheimer’s disease.
        </p>
        <p>
          Anti-amyloid therapies are medicines designed to help the body remove amyloid from the brain. They are given in a medical setting,
          usually as an infusion into a vein.
        </p>
        <Note kind="clinical">
          All information on this page. It also needs a regulatory check, because Australian law restricts advertising prescription
          medicines to the public. No medicine is named here for that reason.
        </Note>
      </Split>
      <Band>
        <h2 className="big">What to know about its role</h2>
        <div className="versus">
          <div className="path light">
            <h3>What it aims to do</h3>
            <List
              items={[
                'Reduce the amount of amyloid in the brain',
                'Slow the rate of decline in some people with early Alzheimer’s disease',
              ]}
            />
          </div>
          <div className="path grey">
            <h3>What it does not do</h3>
            <List
              items={[
                'Cure Alzheimer’s disease',
                'Bring back memories or abilities that have been lost',
                'Work in the same way for every person',
                'Treat other types of dementia',
              ]}
              cls="plain"
            />
          </div>
        </div>
        <p className="measure">Results vary from person to person. No one can promise how an individual will respond.</p>
      </Band>
      <Split
        title="Working out if it may be suitable"
        tone="pale"
        intro="Specialist assessment is important because the possible benefit and the risks differ for each person."
      >
        <Steps
          items={[
            ['Confirm the diagnosis', 'The specialist reviews symptoms and thinking, and considers other causes.'],
            ['Check for amyloid', 'Special scans or tests are needed to show that amyloid is present in the brain.'],
            [
              'Look at safety',
              'A brain MRI, other health conditions and current medicines, especially blood thinners, all affect the decision. Genetic testing may be discussed.',
            ],
            [
              'Talk it through',
              'You and your family discuss the possible benefits, risks, costs and visits involved. You can take your time, and you can say no.',
            ],
          ]}
        />
        <Note kind="clinical">
          Eligibility criteria, the tests used, and which parts of treatment are provided at the clinic or elsewhere.
        </Note>
      </Split>
      <Split title="Monitoring and ongoing care">
        <p className="large">These medicines can cause serious side effects, so regular monitoring is an essential part of treatment.</p>
        <Rows
          items={[
            [
              'Brain scans',
              'MRI scans are used to look for swelling or small areas of bleeding in the brain. These may cause no symptoms, but can sometimes be serious.',
            ],
            [
              'Reactions',
              'Some people have a reaction during or after an infusion. Staff watch for this and explain what to look out for at home.',
            ],
            ['Regular reviews', 'The specialist checks memory, daily life and safety, and whether it still makes sense to continue.'],
            ['Care with your GP', 'Your GP needs to know about the treatment, because it can affect other medical decisions.'],
          ]}
        />
      </Split>
      <Split title="If it is not the right option" tone="grey">
        <p>
          Many people are not suited to this treatment, or decide against it. That is not the end of care. Other medicines, brain health
          advice, practical support and planning can all make a difference.
        </p>
        <p>
          <Link to="comprehensive-geriatric-assessment">See how a comprehensive assessment can help</Link>
        </p>
      </Split>
      <HowToEnquire
        patients="We can arrange an assessment to talk about your diagnosis and options. An assessment does not mean treatment will be offered."
        gps="Please include cognitive test results, imaging reports and all current medicines, including any anticoagulants."
      />
    </>
  );
}
