import type { ReactNode } from 'react';
import { Hero } from './Sections';
import { SideNav } from './SideNav';

interface LegalPageProps {
  title: string;
  lead: string;
  warn: ReactNode;
  sections: [id: string, title: string, body: ReactNode][];
}
export function LegalPage({ title, lead, warn, sections }: LegalPageProps) {
  return (
    <>
      <Hero
        tone="white"
        cls="hero-short"
        title={
          <h1>
            <strong>{title}</strong>
          </h1>
        }
        lead={lead}
      />
      <div className="wrap split index-page">
        <div className="split-head">
          <SideNav items={sections.map(([id, t]) => [id, t])} />
        </div>
        <div className="split-body">
          {warn}
          {sections.map(([id, t, body]) => (
            <section className="clause" id={id} key={id}>
              <h2>{t}</h2>
              {body}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
