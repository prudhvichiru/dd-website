import { useEffect, useRef, useState } from 'react';
import { nav } from '../data/site';
import { pageUrl } from './Links';
import { Chevron, Svg } from './Shapes';

export function Header({ slug }: { slug: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const groupButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const closeMenu = () => {
    setMenuOpen(false);
    setOpenGroup(null);
  };

  // Menus close on Escape, returning focus to their button, or on a click outside
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (openGroup !== null) {
        groupButtons.current[openGroup]?.focus();
        setOpenGroup(null);
      } else if (menuOpen) {
        closeMenu();
        menuButton.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Node && e.target.isConnected && !header.current?.contains(e.target)) closeMenu();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [openGroup, menuOpen]);

  return (
    <header className="header" ref={header}>
      <div className="wrap">
        <a className="logo" href="index.html" aria-label="Dementia Diagnostics home">
          <Svg name="logo-stacked" />
        </a>
        <button
          type="button"
          className="menu-btn"
          ref={menuButton}
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <i aria-hidden="true" />
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'} id="nav" aria-label="Main">
          <ul>
            {nav.map((item, i) =>
              'href' in item ? (
                <li key={item.label}>
                  <a className="nav-top" href={pageUrl(item.href)} aria-current={item.href === slug ? 'page' : undefined}>
                    {item.label}
                  </a>
                </li>
              ) : (
                <li
                  key={item.label}
                  className="has-sub"
                  onBlur={(e) => {
                    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && !menuOpen)
                      setOpenGroup((g) => (g === i ? null : g));
                  }}
                >
                  <button
                    type="button"
                    className={item.children.some(([s]) => s === slug) ? 'nav-top here' : 'nav-top'}
                    ref={(el) => {
                      groupButtons.current[i] = el;
                    }}
                    aria-expanded={openGroup === i}
                    aria-controls={`sub-${i}`}
                    onClick={() => setOpenGroup(openGroup === i ? null : i)}
                  >
                    {item.label}
                    <Chevron />
                  </button>
                  <ul className="sub" id={`sub-${i}`}>
                    {item.children.map(([s, name]) => (
                      <li key={s}>
                        <a href={pageUrl(s)} aria-current={s === slug ? 'page' : undefined}>
                          {name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ),
            )}
          </ul>
          <a
            className="btn btn-primary nav-book"
            href="book-an-appointment.html"
            aria-current={slug === 'book-an-appointment' ? 'page' : undefined}
          >
            Book an Appointment
          </a>
        </nav>
      </div>
    </header>
  );
}
