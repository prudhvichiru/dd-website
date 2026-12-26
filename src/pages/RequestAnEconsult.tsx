import { Headline, Hero, HeroPanel, Split, Band } from '../components/Sections';
import { Link } from '../components/Links';
import { List, Rows, Note } from '../components/Content';
import { EnquiryForm, ConsentText } from '../components/EnquiryForm';
import { gpFields } from '../data/gpFields';

export function RequestAnEconsult() {
  return (
    <>
      <Hero
        tone="light"
        crumb="I am a GP"
        title={<Headline first="Have a question?" second="Request an eConsult." />}
        lead="An eConsult is a written question from a GP to a specialist. It gives you general advice, so you can keep caring for your patient."
        actions={
          <a className="btn btn-dark" href="#econsult-form">
            Write your question
          </a>
        }
        cls="hero-with-panel"
        art={
          <HeroPanel
            title="At a glance"
            items={[
              'For general advice, without seeing the patient',
              'Sent by a GP, answered by a specialist',
              'Handled by email',
              'No patient names or identifying details',
            ]}
          />
        }
      />
      <Split title="When an eConsult can help">
        <div className="cols">
          <div>
            <h3>Good questions for an eConsult</h3>
            <List
              items={[
                'Which tests are worth doing before I refer?',
                'How should I interpret this cognitive test result?',
                'What should I consider when reviewing medicines in an older patient?',
                'Does this pattern of symptoms need a specialist assessment?',
              ]}
            />
          </div>
          <div>
            <h3>Refer the patient instead when</h3>
            <List
              items={[
                'A diagnosis needs to be made',
                'An examination or detailed history is needed',
                'Treatment needs specialist monitoring',
                'A formal report or capacity opinion is needed',
              ]}
              cls="plain"
            />
            <p>
              <Link to="refer-a-patient">Refer a patient</Link>
            </p>
          </div>
        </div>
      </Split>
      <Split title="What to include" tone="grey">
        <Rows
          items={[
            ['One clear question', 'Start with the question you want answered. If you have several, put the most important first.'],
            ['A short summary', 'Give the patient’s age range, the main symptoms, how long they have lasted and relevant conditions.'],
            ['What you have done', 'List key results, current medicines and anything already tried.'],
            ['No identifying details', 'Leave out the patient’s name, date of birth, address and Medicare number.'],
          ]}
        />
      </Split>
      <Split title="How we reply">
        <p>
          eConsults are handled by email. A specialist reads your question and replies to the address you give. They may ask for more
          detail, or suggest a referral if written advice would not be safe or complete.
        </p>
        <p>The advice is general. You remain responsible for your patient’s care, and for deciding whether the advice fits.</p>
        <Note kind="clinic">
          Usual reply time, any fee, and how eConsult correspondence is recorded. No reply time is promised on this page until the clinic
          confirms one.
        </Note>
      </Split>
      <Band tone="pale">
        <div className="form-layout">
          <div>
            <h2 id="econsult-form">Your question</h2>
            <EnquiryForm
              id="econsult"
              submit="Send eConsult request"
              sent="Thank you. Your eConsult request has been sent to Dementia Diagnostics. The reply will come to the email address you gave."
              sections={[
                { title: 'About you', fields: [...gpFields] },
                {
                  title: 'About the question',
                  fields: [
                    {
                      name: 'Topic',
                      label: 'Topic',
                      type: 'select',
                      required: true,
                      error: 'Choose the closest topic.',
                      options: [
                        'Memory and cognition',
                        'Dementia diagnosis or management',
                        'Medicines in older people',
                        'Mental health in later life',
                        'Behaviour changes in dementia',
                        'Anti-amyloid therapy',
                        'Capacity',
                        'Something else',
                      ],
                    },
                    {
                      name: 'Question',
                      label: 'What would you like to ask?',
                      type: 'area',
                      required: true,
                      rows: 4,
                      error: 'Write the question you want answered.',
                    },
                    {
                      name: 'Summary',
                      label: 'Short clinical summary',
                      type: 'area',
                      required: true,
                      rows: 7,
                      hint: 'Please leave out anything that could identify the patient.',
                      error: 'Add a short clinical summary.',
                    },
                    {
                      name: 'No identifying details',
                      type: 'consent',
                      label: 'I have left out the patient’s name, date of birth, address and Medicare number.',
                      error: 'Confirm that you have removed identifying details.',
                    },
                    {
                      name: 'Privacy consent',
                      type: 'consent',
                      label: <ConsentText what="reply to this request" />,
                      error: 'Tick the box to agree before you send your request.',
                    },
                  ],
                },
              ]}
            />
          </div>
          <aside className="form-aside">
            <h2>Not for urgent care</h2>
            <p>
              eConsults are not monitored around the clock. For urgent concerns, call <a href="tel:000">000</a> or contact your local
              hospital’s on-call specialist.
            </p>
          </aside>
        </div>
      </Band>
    </>
  );
}
