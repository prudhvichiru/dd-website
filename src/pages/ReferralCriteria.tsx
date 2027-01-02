import { Hero } from '../components/Sections';
import { Link, Button } from '../components/Links';
import { List, Note } from '../components/Content';
import { SideNav } from '../components/SideNav';
import { Duo } from '../components/Shapes';

const criteria: [id: string, title: string, slug: string, label: string, lead: string, items: string[]][] = [
  [
    'cognitive-concerns',
    'Cognitive concerns',
    'patient-information',
    'Information you can share with patients',
    'New or progressing changes in memory, language, attention, judgement or orientation.',
    [
      'Change noticed by the patient, their family or your practice',
      'Difficulty with tasks the person used to manage, such as medicines, money or driving',
      'Symptoms that continue after common reversible causes have been considered',
      'An unclear picture, or a cognitive screen that does not match how the person is functioning',
    ],
  ],
  [
    'suspected-dementia',
    'Suspected dementia',
    'comprehensive-geriatric-assessment',
    'Comprehensive Geriatric Assessment',
    'A pattern of decline that affects daily life, where a diagnosis needs to be made or clarified.',
    [
      'Diagnosis and identification of the likely type of dementia',
      'Unusual features, such as early behaviour change, hallucinations, falls or movement symptoms',
      'Rapid change, or symptoms in a younger person',
      'Advice on management, safety and planning after diagnosis',
    ],
  ],
  [
    'alzheimers-assessment',
    'Alzheimer’s disease assessment',
    'high-risk-alzheimers-screening',
    'High-Risk Alzheimer’s Screening',
    'Assessment for people with possible early Alzheimer’s disease, or a higher likelihood of developing it.',
    [
      'Mild cognitive changes with largely preserved independence',
      'A significant family history that is causing concern',
      'Questions about whether further tests would help',
      'Review of an existing diagnosis',
    ],
  ],
  [
    'complex-geriatric',
    'Complex geriatric presentations',
    'comprehensive-geriatric-assessment',
    'Comprehensive Geriatric Assessment',
    'Several health problems interacting in ways that are hard to manage one at a time.',
    [
      'Multiple conditions, or many medicines',
      'Falls, frailty, weight loss or reduced mobility',
      'Repeated hospital visits, or loss of function',
      'Increasing care needs, or carer strain',
    ],
  ],
  [
    'older-adult-psychiatry',
    'Older adults requiring psychiatric assessment',
    'old-age-psychiatry',
    'Old Age Psychiatry',
    'New, returning or treatment-resistant mental health symptoms in later life.',
    [
      'Depression or anxiety that has not improved as expected',
      'Late-onset psychosis, paranoia or mania',
      'Uncertainty between depression, delirium and dementia',
      'Changes in behaviour or psychological symptoms in a person living with dementia',
    ],
  ],
  [
    'capacity',
    'Capacity assessment',
    'capacity-assessment',
    'Capacity Assessment',
    'A question about whether a person can make a specific decision.',
    [
      'A clear decision that needs to be made, such as one about health care, living arrangements or finances',
      'Doubt or disagreement about the person’s ability to make it',
      'A cognitive or mental health condition that may affect decision-making',
      'Any date by which the decision is needed',
    ],
  ],
  [
    'anti-amyloid',
    'Consideration of anti-amyloid therapy',
    'anti-amyloid-therapy',
    'Anti-Amyloid Therapy for Alzheimer’s',
    'Specialist review for a patient who may have early Alzheimer’s disease and wants to know if treatment could be suitable.',
    [
      'Mild cognitive impairment or mild dementia, where Alzheimer’s disease is suspected or confirmed',
      'The patient understands that referral does not mean treatment will be recommended',
      'Current medicines are listed, especially anticoagulants and antiplatelets',
      'Previous brain imaging, bleeding, stroke or MRI restrictions are noted',
    ],
  ],
];

export function ReferralCriteria() {
  return (
    <>
      <Hero
        tone="pale"
        crumb="I am a GP"
        title={
          <h1>
            <strong>Referral criteria</strong>
          </h1>
        }
        lead="Use this page as a guide, not a gate. If a patient does not fit neatly into one group, tell us what worries you."
        art={<Duo name="rings" photo="step-specialist" ext="png" alt="GP specialist consultation" pos="50% 30%" />}
      />
      <div className="wrap split index-page">
        <div className="split-head">
          <SideNav
            items={[...criteria.map(([id, t]): [string, string] => [id, t]), ['urgent', 'When not to refer here']]}
            label="Reasons to refer"
          />
        </div>
        <div className="split-body">
          <Note kind="clinical">
            These are general prompts, not eligibility rules. The specialists need to confirm any age limits, test scores, required
            investigations or exclusions before this page is final.
          </Note>
          {criteria.map(([id, t, slug, label, lead, items]) => (
            <section key={id} className="criterion" id={id}>
              <h2>{t}</h2>
              <p className="large">{lead}</p>
              <h3>{id === 'capacity' || id === 'anti-amyloid' ? 'Helpful to tell us' : 'Consider referring for'}</h3>
              <List items={items} />
              <p>
                <Link to={slug}>{label}</Link>
              </p>
              {id === 'anti-amyloid' ? (
                <Note kind="clinical">
                  Eligibility for anti-amyloid therapy, including disease stage, required scans, and medicines or conditions that rule it
                  out.
                </Note>
              ) : null}
            </section>
          ))}
          <section className="criterion urgent" id="urgent">
            <h2>When not to refer here</h2>
            <p>We are not an emergency service. Please use emergency or acute services for:</p>
            <List
              items={[
                'Sudden confusion or suspected delirium',
                'Possible stroke, head injury or seizure',
                'Immediate risk of suicide or harm to others',
                'Any rapidly worsening medical condition',
              ]}
            />
            <p>
              Call <a href="tel:000">000</a> or send the patient to the nearest emergency department.
            </p>
          </section>
          <div className="actions">
            <Button to="refer-a-patient">Refer a patient</Button> <Link to="request-an-econsult">Not sure? Request an eConsult</Link>
          </div>
        </div>
      </div>
    </>
  );
}
