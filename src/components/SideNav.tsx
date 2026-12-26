import { useEffect, useState } from 'react';

interface SideNavProps {
  items: [id: string, title: string][];
  label?: string;
}
/** Page index that highlights the section being read. */
export function SideNav({ items, label = 'On this page' }: SideNavProps) {
  const [current, setCurrent] = useState<string>();
  const ids = items.map(([id]) => id).join(' ');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }),
      { rootMargin: '-20% 0px -70% 0px' },
    );
    ids.split(' ').forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [ids]);

  return (
    <nav className="side-nav" aria-label={label}>
      <h2>{label}</h2>
      <ul>
        {items.map(([id, title]) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
