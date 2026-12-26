import { Hero, Split, Band, HowToEnquire } from '../components/Sections';
import { Button } from '../components/Links';
import { Rows, Steps } from '../components/Content';
import { Duo } from '../components/Shapes';

export function OldAgePsychiatry() {
  return (
    <>
      <Hero
        tone="pale"
        crumb="Our Services"
        title={
          <h1>
            <strong>Old Age Psychiatry</strong>
          </h1>
        }
        lead="Feeling low, anxious or unlike yourself is not a normal part of getting older. Specialist help is available."
        actions={
          <Button to="book-an-appointment" kind="dark">
            Ask about an appointment
          </Button>
        }
        art={<Duo name="dots" photo="beach-portrait" alt="An older woman in a wetsuit laughing on a sunny beach." pos="42% 70%" />}
      />
      <Split title="What an old age psychiatrist does">
        <p className="large">An old age psychiatrist is a doctor who specialises in the mental health of older people.</p>
        <p>
          They assess, diagnose and treat mental health conditions. They also understand how physical illness, medicines, grief, isolation
          and changes in the brain can affect how someone feels and behaves.
        </p>
      </Split>
      <Split title="Concerns we can assess" tone="grey">
        <Rows
          items={[
            ['Depression', 'Low mood, tiredness, poor sleep or appetite, or losing interest in people and activities.'],
            ['Anxiety', 'Constant worry, panic, or avoiding things that used to be easy.'],
            ['Psychosis', 'Hearing or seeing things others do not, or strong beliefs that cause distress.'],
            ['Changes linked with dementia', 'Agitation, suspicion, withdrawal or changes in sleep in a person living with dementia.'],
            ['Long-term conditions', 'Bipolar disorder, schizophrenia and other conditions that may need different care with age.'],
          ]}
        />
      </Split>
      <Band tone="dark">
        <h2 className="big">Mood, mind and age are connected</h2>
        <div className="trio">
          <div>
            <h3>Mental health</h3>
            <p>Depression can slow thinking and make memory worse. With treatment, thinking may improve.</p>
          </div>
          <div>
            <h3>Cognition</h3>
            <p>Early dementia can first appear as low mood, anxiety or a change in personality.</p>
          </div>
          <div>
            <h3>Ageing</h3>
            <p>Illness, pain, loss and loneliness can affect both. So can the medicines we take.</p>
          </div>
        </div>
        <p className="measure">
          Because these overlap, it can be hard to know what is causing what. Careful assessment helps separate them, or shows how they are
          working together.
        </p>
      </Band>
      <Split title="The assessment">
        <Steps
          items={[
            ['Your story', 'The psychiatrist asks about what has been happening, your health, your life and what helps.'],
            ['Another point of view', 'With your permission, a family member, carer or your GP may share what they have seen.'],
            ['Memory and physical health', 'A short memory check and a review of your medicines and results may be included.'],
            [
              'A plan you understand',
              'Options may include talking therapies, changes to medicines, practical support or care with your GP. You will have a say in what happens.',
            ],
          ]}
        />
      </Split>
      <Split title="If you need help now" tone="pale">
        <p>
          This clinic does not provide crisis care. If you or someone else is in danger, call <a href="tel:000">000</a>.
        </p>
        <p>
          To talk to someone at any time, call Lifeline on <a href="tel:131114">13 11 14</a>.
        </p>
      </Split>
      <HowToEnquire
        patients="Start by talking with your GP, or send us an enquiry. A family member can contact us with you."
        gps="Please include past mental health history, current and previous medicines, and any risk concerns."
        title="How to access this service"
      />
    </>
  );
}
