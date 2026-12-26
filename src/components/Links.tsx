import type { ReactNode } from 'react';
import { Arrow } from './Shapes';

/** 'about-us#specialists' becomes 'about-us.html#specialists'. */
export const pageUrl = (to: string) => {
  const [slug, hash] = to.split('#');
  return `${slug}.html${hash ? `#${hash}` : ''}`;
};

interface LinkProps {
  to: string;
  children: ReactNode;
}
export function Link({ to, children }: LinkProps) {
  return <a href={pageUrl(to)}>{children}</a>;
}
export function Button({ to, kind = 'primary', children }: LinkProps & { kind?: 'primary' | 'dark' | 'outline' }) {
  return (
    <a href={pageUrl(to)} className={`btn btn-${kind}`}>
      {children}
    </a>
  );
}
export function PrintButton() {
  return (
    <button type="button" className="btn btn-dark" onClick={() => window.print()}>
      Print this page
    </button>
  );
}
export function LinkRows({ items }: { items: [to: string, title: string, detail: string][] }) {
  return (
    <ul className="link-rows">
      {items.map(([to, title, detail]) => (
        <li key={to}>
          <a href={pageUrl(to)}>
            <span>
              <strong>{title}</strong>
              <span>{detail}</span>
            </span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}
