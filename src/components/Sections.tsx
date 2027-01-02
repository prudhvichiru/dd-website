import type { ReactNode } from 'react';
import { Button } from './Links';

type Tone = 'white' | 'grey' | 'pale' | 'light' | 'dark';
/** Joins class names, leaving out empty ones. */
const cx = (...names: (string | undefined | false)[]) => names.filter(Boolean).join(' ');

/** Two-line brand headline: the challenge in regular, the answer in bold. */
export function Headline({ first, second }: { first: string; second: string }) {
  return (
    <h1>
      <span>{first}</span> <strong>{second}</strong>
    </h1>
  );
}

interface HeroProps {
  tone?: Tone;
  crumb?: string;
  title: ReactNode;
  lead: string;
  actions?: ReactNode;
  art?: ReactNode;
  cls?: string;
}
export function Hero({ tone = 'pale', crumb, title, lead, actions, art, cls }: HeroProps) {
  return (
    <section className={cx('hero', tone, !!art && 'has-art', cls)}>
      <div className="wrap hero-grid">
        <div className="hero-text">
          {crumb && <p className="crumb">{crumb}</p>}
          {title}
          <p className="lead">{lead}</p>
          {actions && <div className="actions">{actions}</div>}
        </div>
        {art && <div className="hero-art">{art}</div>}
      </div>
    </section>
  );
}
/** Useful hero side panel: the page's own contents or key facts, instead of decoration. */
export function HeroPanel({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <div className="hero-panel">
      <h2>{title}</h2>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

interface SplitProps {
  title: string;
  children: ReactNode;
  intro?: string;
  tone?: Tone;
  id?: string;
  cls?: string;
  art?: ReactNode;
}
/** Heading in the left four columns, content in the right eight: the brand grid. */
export function Split({ title, children, intro, tone = 'white', id, cls, art }: SplitProps) {
  return (
    <section className={cx('band', tone, cls)} id={id}>
      <div className="wrap split">
        <div className="split-head">
          {art && <div className="split-art" aria-hidden="true">{art}</div>}
          <h2>{title}</h2>
          {intro && <p>{intro}</p>}
        </div>
        <div className="split-body">{children}</div>
      </div>
    </section>
  );
}
export function Band({ children, tone = 'white', id, cls }: { children: ReactNode; tone?: Tone; id?: string; cls?: string }) {
  return (
    <section className={cx('band', tone, cls)} id={id}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function NextStep({ title, items }: { title: string; items: [heading: string, text: ReactNode, action: ReactNode][] }) {
  return (
    <section className="band next light">
      <div className="wrap split">
        <div className="split-head">
          <h2>{title}</h2>
        </div>
        <div className="split-body next-grid">
          {items.map(([h, t, action]) => (
            <div key={h}>
              <h3>{h}</h3>
              {typeof t === 'string' ? <p>{t}</p> : t}
              {action}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
/** Closing section of every service page. */
export function HowToEnquire({ patients, gps, title = 'How to enquire' }: { patients: string; gps: string; title?: string }) {
  return (
    <NextStep
      title={title}
      items={[
        ['Patients and families', patients, <Button to="book-an-appointment">Book an appointment</Button>],
        [
          'General practitioners',
          gps,
          <Button to="refer-a-patient" kind="outline">
            Refer a patient
          </Button>,
        ],
      ]}
    />
  );
}
