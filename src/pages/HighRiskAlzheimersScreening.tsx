import { Hero, Split, Band, HowToEnquire } from '../components/Sections';
import { Link, Button } from '../components/Links';
import { List, Rows, Pills, Note } from '../components/Content';
import { Duo } from '../components/Shapes';

export function HighRiskAlzheimersScreening() {
  return (
    <>
      <Hero
        tone="light"
        crumb="Our Services"
        title={
          <h1>
            <strong>High-Risk Alzheimer’s Screening</strong>
          </h1>
        }
        lead="If Alzheimer’s disease runs in your family, or you have noticed small changes, you may want to know where you stand."
        actions={
          <Button to="book-an-appointment" kind="dark">
            Ask about screening
          </Button>
        }
        art={<Duo name="rays" photo="step-notice" ext="png" alt="Person at home, noticing memory changes" pos="50% 30%" />}
      />
      <Split title="What screening involves">
        <p className="large">
          Screening is a specialist review of your memory, thinking, health and family history. It looks for early signs that need a closer
          look.
        </p>
        <p>
          It is not a single test, and it is not a diagnosis. The aim is to understand your situation and decide, together, whether anything
          more is needed.
        </p>
      </Split>
      <Split title="Who may benefit" tone="grey">
        <List
          items={[
            'People with a parent, brother or sister who has or had Alzheimer’s disease',
            'People who have noticed a mild but lasting change in memory or thinking',
            'People who have been told they have mild cognitive impairment',
            'People with health conditions linked to a higher chance of dementia, such as high blood pressure, diabetes or stroke',
          ]}
        />
        <p>Having a risk factor does not mean you will develop Alzheimer’s disease. Many people with a family history never do.</p>
        <Note kind="clinical">Who this service is for, including any age range or definition of “high risk”.</Note>
      </Split>
      <Band>
        <h2 className="big">Why finding changes early matters</h2>
        <Pills
          items={[
            [
              'Find other causes',
              'Low mood, poor sleep, thyroid problems, low vitamin B12 and some medicines can affect memory. Some of these can be treated.',
            ],
            [
              'Look after your brain',
              'Hearing, blood pressure, exercise, smoking and social connection all play a part in brain health. Early advice gives you time to act.',
            ],
            [
              'Plan in your own words',
              'If there is a diagnosis, knowing sooner gives you more time to make decisions, arrange support and consider your options.',
            ],
          ]}
        />
      </Band>
      <Split title="What the assessment may include" tone="pale">
        <Rows
          items={[
            [
              'A conversation',
              'Your health, family history and what you have noticed. Someone close to you can add their view, if you wish.',
            ],
            [
              'Memory and thinking tasks',
              'Short exercises that look at memory, attention, language and problem solving. There is no pass or fail.',
            ],
            ['A health review', 'A look at your medical conditions, medicines, mood, sleep and recent test results.'],
            [
              'Further tests, if useful',
              'Your specialist may suggest blood tests or a brain scan. They will explain the reason, the limits and any cost before you decide.',
            ],
          ]}
        />
        <Note kind="clinical">Which tests, scans or biomarkers are offered as part of this service.</Note>
      </Split>
      <Split title="What happens after screening">
        <div className="cols three">
          <div>
            <h3>Nothing of concern</h3>
            <p>You will get advice on brain health and on what would be worth checking in future.</p>
          </div>
          <div>
            <h3>Something to watch</h3>
            <p>Your specialist may suggest a repeat assessment, so any change over time can be seen.</p>
          </div>
          <div>
            <h3>A closer look needed</h3>
            <p>
              You will be offered further assessment.{' '}
              <Link to="comprehensive-geriatric-assessment">A comprehensive geriatric assessment</Link> may be the next step.
            </p>
          </div>
        </div>
        <p>Results can bring up strong feelings, whatever they show. You will have time to ask questions, and we can talk about support.</p>
      </Split>
      <HowToEnquire
        patients="Tell us about your concern or family history. We will talk with you about whether screening makes sense."
        gps="Please include family history, any cognitive test results and recent blood tests."
      />
    </>
  );
}
