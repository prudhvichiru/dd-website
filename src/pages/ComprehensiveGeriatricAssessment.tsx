import { Hero, Split, Band, HowToEnquire } from '../components/Sections';
import { Link, Button } from '../components/Links';
import { List, Steps } from '../components/Content';
import { BrandForm } from '../components/Shapes';

export function ComprehensiveGeriatricAssessment() {
  return (
    <>
      <Hero
        tone="dark"
        crumb="Our Services"
        title={
          <h1>
            <strong>Comprehensive Geriatric Assessment</strong>
          </h1>
        }
        lead="A full review of an older person’s health and daily life, brought together in one clear plan."
        actions={<Button to="book-an-appointment">Ask about an assessment</Button>}
        cls="hero-crop"
        art={
          <>
            <BrandForm name="blocks" />
            <BrandForm name="blocks" />
          </>
        }
      />
      <Split title="What it is">
        <p className="large">As we get older, health problems rarely come one at a time.</p>
        <p>
          A fall may be linked to a medicine. Weight loss may be linked to low mood. Confusion may be linked to an infection. When each
          problem is treated alone, the link can be missed.
        </p>
        <p>
          A comprehensive geriatric assessment looks at everything together. It is led by a specialist doctor for older people, called a
          geriatrician.
        </p>
      </Split>
      <Band tone="light">
        <h2 className="big">Eight parts of one picture</h2>
        <ul className="aspects">
          {[
            ['Physical health', 'Current conditions, pain, sleep and past illnesses'],
            ['Memory and thinking', 'Memory, attention, language and judgement'],
            ['Mood and wellbeing', 'Sadness, worry, grief and loss of interest'],
            ['Medicines', 'What each one is for, and whether it is still helping'],
            ['Movement and falls', 'Balance, strength, walking and safety'],
            ['Eating and weight', 'Appetite, nutrition, swallowing and weight change'],
            ['Daily life', 'Washing, dressing, cooking, money and driving'],
            ['Home and support', 'Living situation, family, carers and services'],
          ].map(([h, t]) => (
            <li key={h}>
              <h3>{h}</h3>
              <p>{t}</p>
            </li>
          ))}
        </ul>
      </Band>
      <Split title="Who it can help">
        <List
          items={[
            'Older people living with several health conditions',
            'People who have started to fall, lose weight or slow down',
            'People who take many medicines',
            'People whose memory or independence has changed',
            'People who have been in hospital more than once, or are finding it hard to recover',
            'Families who are worried that the current support is no longer enough',
          ]}
        />
      </Split>
      <Split title="Finding complex care needs" tone="grey">
        <p>
          Some needs are easy to miss in a short appointment. A longer, structured review can show where problems overlap and which ones
          matter most.
        </p>
        <p>
          It can also point to practical help, such as physiotherapy, occupational therapy, changes to medicines, home support or an aged
          care assessment.
        </p>
        <p>
          The plan starts with the person’s own goals. For one person that may be staying at home. For another, it may be walking to the
          shops again.
        </p>
      </Split>
      <Split title="What to expect">
        <Steps
          items={[
            ['Before the visit', 'We ask for your medicines, recent results and letters. A family member or carer is welcome to come.'],
            ['During the visit', 'The geriatrician talks with you, examines you and may check your memory, balance and blood pressure.'],
            ['Bringing it together', 'We talk through the main findings and agree on what to do first.'],
            ['After the visit', 'Your GP receives a letter with the plan. We tell you if a follow-up visit is needed.'],
          ]}
        />
        <p>
          <Link to="patient-information#prepare">Use our checklist to prepare</Link>
        </p>
      </Split>
      <HowToEnquire
        patients="Tell us about the main concerns. You do not need to know which service is right."
        gps="Please include a medical summary, a current medicines list and recent hospital letters."
        title="Arrange an assessment"
      />
    </>
  );
}
