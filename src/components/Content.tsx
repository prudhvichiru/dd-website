import { Fragment, type ReactNode } from 'react';
import { settings, type Location } from '../data/site';

type Pair = [heading: ReactNode, text: ReactNode];

export function List({ items, cls = 'ticks' }: { items: ReactNode[]; cls?: string }) {
  return (
    <ul className={cls}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
/** Plain text becomes a paragraph. Anything richer is shown as given. */
export function Rows({ items }: { items: Pair[] }) {
  return (
    <div className="rows">
      {items.map(([h, t], i) => (
        <div className="row" key={i}>
          <h3>{h}</h3>
          <div>{typeof t === 'string' ? <p>{t}</p> : t}</div>
        </div>
      ))}
    </div>
  );
}
export function Steps({ items }: { items: Pair[] }) {
  return (
    <ol className="steps">
      {items.map(([h, t], i) => (
        <li key={i}>
          <div>
            <h3>{h}</h3>
            <p>{t}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
export function Pills({ items }: { items: Pair[] }) {
  return (
    <div className="pills">
      {items.map(([h, t], i) => (
        <div className="pill" key={i}>
          <h3>{h}</h3>
          <p>{t}</p>
        </div>
      ))}
    </div>
  );
}
export function Faqs({ items }: { items: Pair[] }) {
  return (
    <div className="faqs">
      {items.map(([q, a], i) => (
        <details key={i}>
          <summary>
            <h3>{q}</h3>
            <i aria-hidden="true" />
          </summary>
          <div>{a}</div>
        </details>
      ))}
    </div>
  );
}
export function Address({ location }: { location: Location }) {
  return (
    <address>
      {location.lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </address>
  );
}

const kinds = { clinic: 'To be confirmed by the clinic', clinical: 'Clinical confirmation needed', legal: 'Legal approval needed' };
/** Marks anything the clinic has not supplied. The build also collects these in REVIEW.md. */
export function Note({ kind, children }: { kind: keyof typeof kinds; children: ReactNode }) {
  if (!settings.showReviewNotes) return null;
  return (
    <aside className="note" aria-label={kinds[kind]}>
      <strong>{kinds[kind]}</strong>
      <p>{children}</p>
    </aside>
  );
}
