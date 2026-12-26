import { Hero, Split, HowToEnquire } from '../components/Sections';
import { Button } from '../components/Links';
import { List, Rows, Steps, Note } from '../components/Content';
import { Duo } from '../components/Shapes';

export function CapacityAssessment() {
  return (
    <>
      <Hero
        tone="dark"
        crumb="Our Services"
        title={
          <h1>
            <strong>Capacity Assessment</strong>
          </h1>
        }
        lead="A capacity assessment looks at whether a person can make a particular decision, at the time it needs to be made."
        actions={
          <>
            <Button to="book-an-appointment">Ask about an assessment</Button>
            <Button to="capacity-assessment#how-it-is-done" kind="outline">
              See how it is done
            </Button>
          </>
        }
        art={<Duo name="rings" photo="telehealth" alt="A man sitting on a couch at home, using a laptop." pos="72% 30%" />}
      />
      <Split title="It is about a decision, not a person">
        <p className="large">A person may find one decision too complex, and still be able to make many others.</p>
        <p>
          Having dementia, a mental illness or an unusual opinion does not automatically mean someone lacks capacity. The starting point is
          that an adult can make their own decisions.
        </p>
        <p>Capacity can also change. Illness, tiredness, medicines or stress can affect it for a while.</p>
      </Split>
      <Split title="Why it may be needed" tone="grey">
        <p>
          Questions often come up when a decision has lasting effects, or when others disagree about whether the person understands it. The
          decision may be about:
        </p>
        <div className="cols">
          <div>
            <h3>Health</h3>
            <p>Agreeing to or refusing treatment.</p>
          </div>
          <div>
            <h3>Living arrangements</h3>
            <p>Moving, accepting support or staying at home.</p>
          </div>
          <div>
            <h3>Money and property</h3>
            <p>Managing finances or selling a home.</p>
          </div>
          <div>
            <h3>Legal documents</h3>
            <p>Making a will or an enduring power of attorney.</p>
          </div>
        </div>
      </Split>
      <Split title="What the specialist considers">
        <Rows
          items={[
            ['Understanding', 'Can the person understand the information that matters for this decision?'],
            ['Weighing up', 'Can they think about the options, and what might happen with each one?'],
            ['Free choice', 'Are they deciding for themselves, without pressure from someone else?'],
            ['Communication', 'Can they let others know their decision, by speaking or in another way?'],
          ]}
        />
      </Split>
      <Split
        title="How it is done"
        id="how-it-is-done"
        tone="pale"
        intro="The person should be treated with respect, and supported to take part as fully as possible."
      >
        <Steps
          items={[
            ['Clarify the decision', 'We confirm exactly what needs to be decided, by when, and who has asked for the assessment.'],
            ['Gather background', 'We review relevant medical information and, where the person agrees, speak with people who know them.'],
            [
              'Meet the person',
              'The specialist explains the purpose and talks with them in private where possible. We make it as easy as we can to take part, including with an interpreter or hearing support.',
            ],
            [
              'Give an opinion',
              'The specialist explains their view and the reasons for it. Any written report is about the decision that was assessed.',
            ],
          ]}
        />
        <Note kind="clinic">Which kinds of capacity assessment the clinic accepts, report formats, fees, and who may request one.</Note>
      </Split>
      <Split title="When a specialist can help">
        <List
          items={[
            'The person has a condition that affects memory, thinking or mood',
            'Family members or professionals disagree',
            'The decision is complex or cannot easily be undone',
            'A GP, solicitor or tribunal has asked for a specialist opinion',
          ]}
        />
        <p>For everyday decisions, a GP or another professional who knows the person may be able to help first.</p>
        <p className="callout">
          <strong>This is general information, not legal advice.</strong> The law on capacity depends on the decision and the state you live
          in. Speak with a solicitor about legal questions.
        </p>
        <Note kind="legal">The description of capacity on this page, checked against current Queensland law and guidelines.</Note>
      </Split>
      <HowToEnquire
        patients="Tell us what decision needs to be made and any important dates. Please let the person know you are contacting us, if you can."
        gps="Please state the specific decision, the reason for concern, relevant diagnoses and any deadline."
        title="How to enquire"
      />
    </>
  );
}
