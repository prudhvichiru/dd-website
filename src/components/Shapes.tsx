import type { FormShape } from '../data/site';

const files = import.meta.glob<string>('../svg/*.svg', { query: '?raw', import: 'default', eager: true });
const camel = (s: string) => s.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());

/** Splits each SVG file into its own attributes and its drawing, once. */
const drawings = Object.fromEntries(
  Object.entries(files).map(([path, source]) => {
    const [, attrs, inner] = source.trim().match(/^<svg\s([^>]*)>([\s\S]*)<\/svg>$/)!;
    const props = Object.fromEntries([...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [camel(k), v]));
    return [path.slice('../svg/'.length, -'.svg'.length), { props, inner }];
  }),
);

/** Official artwork from src/svg, drawn inline so it takes the surrounding text colour. */
export function Svg({ name }: { name: string }) {
  const { props, inner } = drawings[name];
  return <svg {...props} aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: inner }} />;
}

export function BrandForm({ name }: { name: FormShape }) {
  return name === 'solid' ? <span className="d-solid" /> : <Svg name={`form-${name}`} />;
}

interface DuoProps {
  name: FormShape;
  photo?: string;
  alt?: string;
  pos?: string;
  ext?: string;
}
/** The two Ds: a radial form, then a solid D or a photograph cropped to a D. */
export function Duo({ name, photo, alt = '', pos = '50% 50%', ext = 'jpg' }: DuoProps) {
  return (
    <div className="duo">
      <div className="duo-form" aria-hidden="true">
        <BrandForm name={name} />
      </div>
      {photo ? (
        <img className="duo-photo" src={`assets/img/${photo}.${ext}`} alt={alt} style={{ objectPosition: pos }} />
      ) : (
        <span className="d-solid" aria-hidden="true" />
      )}
    </div>
  );
}

export function Framed({ photo, alt, pos = '50% 50%' }: { photo: string; alt: string; pos?: string }) {
  return (
    <div className="framed">
      <img src={`assets/img/${photo}.jpg`} alt={alt} loading="lazy" style={{ objectPosition: pos }} />
    </div>
  );
}

export function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
