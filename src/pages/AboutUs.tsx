import { Headline, Hero, Split, Band } from '../components/Sections';
import { Link, Button } from '../components/Links';
import { Rows, Address } from '../components/Content';
import { Duo } from '../components/Shapes';
import { Profile } from '../components/Profile';
import { services, specialists, locations } from '../data/site';

export function AboutUs() {
  return (
    <>
      <Hero
        tone="dark"
        title={<Headline first="Bringing the bigger picture" second="into focus." />}
        lead="Dementia Diagnostics exists to make dementia care easier to access, easier to understand and more connected."
        art={
          <Duo
            name="dots"
            photo="beach-bench"
            alt="An older person and a younger woman sitting side by side on a bench by the sea."
            pos="80% 50%"
          />
        }
      />
      <Split title="Our purpose">
        <p className="large">We want to create a clearer path from uncertainty to diagnosis, and from diagnosis to the right care.</p>
        <p>
          Dementia can be hard to recognise and harder to talk about. People often see several services before anyone puts the pieces
          together. We bring specialist knowledge and information into one place, and keep the person at the centre.
        </p>
      </Split>
      <Split title="What we focus on" tone="grey">
        <p>
          Our work is cognitive and geriatric care. That means memory and thinking, the health of older people, and mental health in later
          life.
        </p>
        <p>
          Because our specialists cover both geriatric medicine and old age psychiatry, we can consider body, brain and mood in the same
          clinic.
        </p>
        <ul className="link-list">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={s.slug}>{s.name}</Link>
            </li>
          ))}
        </ul>
      </Split>
      <Split title="What guides us">
        <Rows
          items={[
            ['Person first', 'We see the whole person, not just the symptoms.'],
            ['Clarity', 'We turn complexity into clear next steps.'],
            ['Connection', 'We bring the right people, information and care together.'],
            ['Progress', 'We use better tools to raise the standard of dementia care.'],
          ]}
        />
      </Split>
      <Band tone="pale" id="specialists">
        <h2 className="big">Our specialists</h2>
        <div className="profiles">
          {specialists.map((s) => (
            <Profile key={s.id} specialist={s} />
          ))}
        </div>
      </Band>
      <Split title="With patients and families">
        <p>
          We use plain words and explain medical terms. We make room for questions. We speak to the patient first, and welcome the people
          they want beside them.
        </p>
        <p>We are honest about what we know, what we do not know yet and what can be done next.</p>
        <p>
          <Link to="patient-information">What to expect as a patient</Link>
        </p>
      </Split>
      <Split title="With general practitioners" tone="grey">
        <p>
          Your GP knows your history and stays at the centre of your care. We share our findings with them and are clear about who will do
          what.
        </p>
        <p>GPs can also ask us for general advice without referring a patient.</p>
        <p>
          <Link to="gp-overview">How we work with GPs</Link>
        </p>
      </Split>
      <Band tone="light" cls="place">
        <div className="split">
          <div className="split-head">
            <h2>Our Tugun clinic</h2>
          </div>
          <div className="split-body">
            <Address location={locations[0]} />
            <p>Tugun is our first clinic.</p>
            <p className="actions">
              <Button to="contact-us" kind="dark">
                Contact and directions
              </Button>
            </p>
          </div>
        </div>
      </Band>
    </>
  );
}
