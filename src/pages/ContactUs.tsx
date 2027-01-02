import { Hero, Split, Band } from '../components/Sections';
import { Link } from '../components/Links';
import { Rows, Steps, Address, Note } from '../components/Content';
import { EnquiryForm, ConsentText } from '../components/EnquiryForm';
import { specialists, locations, mapLink } from '../data/site';

export function ContactUs() {
  return (
    <>
      <Hero
        tone="pale"
        cls="hero-short"
        title={
          <h1>
            <strong>Contact us</strong>
          </h1>
        }
        lead="Ask a general question or find the clinic. We’re happy to help you work out where to start."
      />
      {locations.map((l) => (
        <Band key={l.id} tone="white" id={l.id}>
          <div className="media">
            <div>
              <h2>{locations.length > 1 ? `${l.name} clinic` : 'Visit the clinic'}</h2>
              <p style={{ marginTop: '1.25rem' }}>Dementia Diagnostics</p>
              <div style={{ marginTop: '1.5rem' }}>
                <Address location={l} />
                {l.phone || l.email || l.hours ? (
                  <>
                    <dl className="details">
                      {l.phone ? (
                        <>
                          <dt>Phone</dt>
                          <dd>
                            <a href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.phone}</a>
                          </dd>
                        </>
                      ) : null}
                      {l.email ? (
                        <>
                          <dt>Email</dt>
                          <dd>
                            <a href={`mailto:${l.email}`}>{l.email}</a>
                          </dd>
                        </>
                      ) : null}
                      {l.hours ? (
                        <>
                          <dt>Opening hours</dt>
                          <dd>{l.hours}</dd>
                        </>
                      ) : null}
                    </dl>
                  </>
                ) : null}
                <p className="actions">
                  <a className="btn btn-dark" href={mapLink(l)}>
                    Open in Google Maps
                  </a>
                </p>
                <Steps items={l.directions} />
                <Note kind="clinic">
                  {`${l.phone && l.email ? '' : 'Phone number and email address, '}opening hours, parking, public transport and accessible entry for the ${l.name} clinic.`}
                </Note>
              </div>
            </div>
            <div className="framed">
              <img
                src="assets/img/clinic-reception.png"
                alt="Dementia Diagnostics clinic reception"
                loading="lazy"
                style={{ aspectRatio: '4/3' }}
              />
            </div>
          </div>
        </Band>
      ))}
      <Split title="Our specialists" tone="grey">
        <Rows
          items={specialists.map((s) => [
            s.name,
            <p>
              {s.role}. <Link to={`about-us#${s.id}`}>{`About ${s.name}`}</Link>
            </p>,
          ])}
        />
      </Split>
      <Band tone="pale">
        <div className="form-layout">
          <div>
            <h2>Send us a message</h2>
            <EnquiryForm
              id="contact"
              submit="Send message"
              sent="Thank you. Your message has been sent to Dementia Diagnostics."
              sections={[
                {
                  title: 'Your message',
                  clinic: true,
                  fields: [
                    { name: 'Name', label: 'Your name', required: true, auto: 'name', half: true, error: 'Enter your name.' },
                    {
                      name: 'I am',
                      label: 'I am',
                      type: 'select',
                      required: true,
                      half: true,
                      options: ['A patient', 'A family member or carer', 'A GP or health professional', 'Someone else'],
                      error: 'Choose the option that fits best.',
                    },
                    {
                      name: 'Email',
                      label: 'Email address',
                      type: 'email',
                      required: true,
                      auto: 'email',
                      half: true,
                      error: 'Enter an email address like name@example.com.',
                    },
                    {
                      name: 'Phone',
                      label: 'Phone number',
                      type: 'tel',
                      auto: 'tel',
                      half: true,
                      pattern: '[0-9 +\\(\\)\\-]{8,}',
                      error: 'Enter a phone number with at least 8 digits.',
                    },
                    {
                      name: 'Message',
                      label: 'How can we help?',
                      type: 'area',
                      required: true,
                      rows: 6,
                      hint: 'Please do not include private medical details here.',
                      error: 'Write your message.',
                    },
                    {
                      name: 'Consent',
                      type: 'consent',
                      label: <ConsentText what="reply to this message" />,
                      error: 'Tick the box to agree before you send your message.',
                    },
                  ],
                },
              ]}
            />
          </div>
          <aside className="form-aside">
            <h2>A quicker way</h2>
            <ul className="link-list">
              <li>
                <Link to="book-an-appointment">Book an appointment</Link>
              </li>
              <li>
                <Link to="refer-a-patient">Refer a patient</Link>
              </li>
              <li>
                <Link to="request-an-econsult">Request an eConsult</Link>
              </li>
            </ul>
            <h2>If it is urgent</h2>
            <p>
              Messages are not monitored for emergencies. Call <a href="tel:000">000</a>.
            </p>
          </aside>
        </div>
      </Band>
    </>
  );
}
