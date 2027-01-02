import { Fragment } from 'react';
import { locations, nav } from '../data/site';
import { Address } from './Content';
import { Link } from './Links';
import { Svg } from './Shapes';

function FooterNav({ label, items }: { label: string; items: [slug: string, name: string][] }) {
  return (
    <nav aria-label={label}>
      <h2>{label}</h2>
      <ul>
        {items.map(([slug, name]) => (
          <li key={slug}>
            <Link to={slug}>{name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const [patient, gp, service] = nav.filter((item) => 'children' in item);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="index.html" aria-label="Dementia Diagnostics home">
              <Svg name="logo-stacked" />
            </a>
            <p className="brandline">Finding what matters in complexity.</p>
            {locations.map((l) => (
              <Fragment key={l.id}>
                <Address location={l} />
                {(l.phone || l.email) && (
                  <p>
                    {l.phone && <a href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.phone}</a>}
                    {l.phone && l.email && <br />}
                    {l.email && <a href={`mailto:${l.email}`}>{l.email}</a>}
                  </p>
                )}
                <p className="footer-abn">Dementia Diagnostics Pty Ltd · ABN 18 700 637 270</p>
              </Fragment>
            ))}
          </div>
          <div className="footer-pair">
            <FooterNav label={patient.label} items={patient.children} />
            <FooterNav
              label="The clinic"
              items={[
                ['about-us', 'About Us'],
                ['contact-us', 'Contact Us'],
              ]}
            />
          </div>
          <FooterNav label={gp.label} items={gp.children} />
          <FooterNav label={service.label} items={service.children} />
        </div>
        <div className="footer-end">
          <p>{`© ${new Date().getFullYear()} Dementia Diagnostics.`}</p>
          <p>
            <Link to="privacy-policy">Privacy Policy</Link> <Link to="terms-of-use">Terms of Use</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
