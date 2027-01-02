import { Headline, Hero } from '../components/Sections';
import { Link, Button, LinkRows } from '../components/Links';
import { Address } from '../components/Content';
import { BrandForm, Duo, Framed, Arrow } from '../components/Shapes';
import { services, specialists, locations, mapLink } from '../data/site';

const l = locations[0];

export function Home() {
  return (
    <>
      <Hero
        tone="dark"
        cls="hero-home"
        title={<Headline first="Making sense of dementia." second="Connecting the right care." />}
        lead="Specialist assessment, diagnosis, treatment and support for memory, thinking and mental health in later life. Our clinic is in Tugun, Queensland."
        actions={
          <>
            <Button to="book-an-appointment">Book an appointment</Button>
            <Button to="refer-a-patient" kind="outline">
              Refer a patient
            </Button>
          </>
        }
        art={
          <Duo name="rings" photo="kitchen" alt="A woman in a green striped shirt smiling in her kitchen, holding a mug." pos="64% 50%" />
        }
      />
      <section className="band white" id="help">
        <div className="wrap">
          <h2 className="big">How can we help you?</h2>
          <div className="paths">
            <div className="path light">
              <h3>I am a patient, or I support someone</h3>
              <p>
                You may have noticed changes in memory, thinking or mood. It’s natural to have questions. We’re here to help you find
                answers.
              </p>
              <LinkRows
                items={[
                  ['patient-information', 'Learn what to expect', 'Signs to look for, the appointment and how to prepare'],
                  ['book-an-appointment', 'Book an appointment', 'Send an enquiry for a face-to-face or telehealth appointment'],
                  ['patient-information#supporting', 'Support someone you love', 'How to raise a concern and get help'],
                ]}
              />
            </div>
            <div className="path pale">
              <h3>I am a GP</h3>
              <p>Refer a patient for specialist assessment, or ask for general advice while you continue their care.</p>
              <LinkRows
                items={[
                  ['refer-a-patient', 'Refer a patient', 'What to include, and the referral form'],
                  ['request-an-econsult', 'Request an eConsult', 'Ask a specialist a question by email'],
                  ['referral-criteria', 'Check referral criteria', 'Common reasons to refer'],
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="band grey">
        <div className="wrap">
          <h2 className="big">From first question to clear next steps</h2>
          <ol className="focus-steps">
            <li>
              <span className="fs-art" aria-hidden="true">
                <Duo name="dots" photo="step-notice" ext="png" alt="" pos="50% 40%" />
              </span>
              <h3>Tell us what you’ve noticed</h3>
              <p>Send an enquiry, or ask your GP to refer you. You don’t need to know which service is right.</p>
            </li>
            <li>
              <span className="fs-art" aria-hidden="true">
                <Duo name="rings" photo="step-specialist" ext="png" alt="" pos="50% 40%" />
              </span>
              <h3>Meet a specialist</h3>
              <p>We listen, review your health and look at memory, thinking and mood together.</p>
            </li>
            <li>
              <span className="fs-art" aria-hidden="true">
                <Duo name="solid" photo="step-next" ext="png" alt="" pos="50% 40%" />
              </span>
              <h3>Know what comes next</h3>
              <p>We explain what we found in plain words, agree on a plan and keep your GP informed.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="band dark">
        <div className="wrap split">
          <div className="split-head">
            <h2>Our services</h2>
            <p>Each service starts with listening. We want to understand the person, not only the symptoms.</p>
          </div>
          <div className="split-body">
            <ul className="service-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={`${s.slug}.html`}>
                    <span className="glyph" aria-hidden="true">
                      {s.icon ? <img src={`assets/img/${s.icon}.png`} alt="" loading="lazy" /> : <BrandForm name={s.form} />}
                    </span>
                    <span>
                      <strong>{s.name}</strong>
                      <span>{s.short}</span>
                    </span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band white">
        <div className="wrap">
          <h2 className="big">Two specialists. One clearer picture.</h2>
          <p className="measure">
            Memory, physical health and mental health affect one another. Our clinic brings a geriatrician and an old age psychiatrist
            together, so they can be looked at together.
          </p>
          <div className="doctor-pills">
            {specialists.map((s) => (
              <a key={s.id} className="doctor-pill" href={`about-us.html#${s.id}`}>
                <span className="dp-name">{s.name}</span>
                <span className="dp-info">
                  <strong>{s.role}</strong>
                  <span>{s.short}</span>
                </span>
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="band pale">
        <div className="wrap media">
          <Framed photo="telehealth" alt="A man sitting on a couch at home, using a laptop." pos="50% 30%" />
          <div>
            <h2>See us in person, or from home</h2>
            <h3>Face-to-face</h3>
            <p>Visit our specialist rooms in Tugun. You are welcome to bring a family member or friend.</p>
            <h3>Telehealth</h3>
            <p>Some appointments may be possible by telehealth. We will let you know whether it suits the care you need.</p>
            <p className="actions">
              <Button to="book-an-appointment">Book an appointment</Button> <Link to="patient-information#prepare">See how to prepare</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="band place light">
        <div className="wrap split">
          <div className="split-head">
            <h2>Find us in Tugun</h2>
          </div>
          <div className="split-body">
            <Address location={l} />
            <p className="actions">
              <a className="btn btn-dark" href={mapLink(l)}>
                Open in Google Maps
              </a>{' '}
              <Link to="contact-us">Contact us</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="wrap">
          <div>
            <h2>
              Noticed a change?
              <br />
              Start with a question.
            </h2>
            <p>Tell us what is on your mind. We will contact you to talk about the next step.</p>
          </div>
          <p className="actions">
            <Button to="book-an-appointment" kind="dark">
              Book an appointment
            </Button>
          </p>
        </div>
      </section>
    </>
  );
}
