import { useEffect } from 'react';

/** Sections settle into place the first time they are reached, unless the visitor prefers reduced motion. */
export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.replace('wait', 'arrive');
          observer.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('.band:not(:has(form)) > .wrap, .closing > .wrap').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add('wait');
        observer.observe(el);
      }
    });
    return () => {
      observer.disconnect();
      document.querySelectorAll('.wait').forEach((el) => el.classList.remove('wait'));
    };
  }, []);
}
