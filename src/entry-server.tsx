import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { locations, plainText, settings, specialists } from './data/site';
import { pages, type Page } from './pages';

export const slugs = pages.map((p) => p.slug);
const address = (slug: string) => `${settings.url}/${slug === 'index' ? '' : `${slug}.html`}`;

/** Facts about the clinic for search engines, on the home and contact pages. */
const clinicData = () =>
  `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': locations.map((l) => ({
      '@type': 'MedicalClinic',
      name: settings.name,
      url: settings.url,
      address: {
        '@type': 'PostalAddress',
        streetAddress: l.street,
        addressLocality: l.suburb,
        addressRegion: l.state,
        addressCountry: 'AU',
      },
      ...(l.phone && { telephone: l.phone }),
      employee: specialists.map((s) => ({ '@type': 'Person', name: plainText(s.name), jobTitle: s.role })),
    })),
  })}</script>`;

const fonts = settings.adobeFontsId
  ? `<link rel="stylesheet" href="https://use.typekit.net/${settings.adobeFontsId}.css">`
  : `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&display=swap">`;

function html(page: Page, dev: boolean) {
  const { slug, desc } = page;
  const title =
    slug === 'index'
      ? 'Dementia Diagnostics | Specialist dementia assessment in Tugun, Queensland'
      : `${page.title} | Dementia Diagnostics`;
  const files = dev
    ? '<link rel="stylesheet" href="/src/styles/style.css">\n<script type="module" src="/src/main.tsx"></script>'
    : '<link rel="stylesheet" href="assets/style.css">\n<script src="assets/site.js" defer></script>';
  return `<!DOCTYPE html>
<html lang="en-AU" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${address(slug)}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="${address(slug)}"><meta property="og:locale" content="en_AU">
<meta name="theme-color" content="#201371">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
${fonts}
<script>document.documentElement.className='js';</script>
${files}
${slug === 'index' || slug === 'contact-us' ? clinicData() : ''}</head>
<body class="page-${slug}">
<div id="root" data-page="${slug}">${renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )}</div>
</body></html>`;
}

export function render(slug: string, { dev = false } = {}) {
  const page = pages.find((p) => p.slug === slug);
  return page ? html(page, dev) : null;
}

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${slugs.map((s) => `<url><loc>${address(s)}</loc></url>`).join('')}</urlset>`;

/** Gathers every "to be confirmed" note from the finished pages. */
export function reviewList(built: [slug: string, html: string][]) {
  let count = 0;
  const parts = built.flatMap(([slug, page]) => {
    const notes = [...page.matchAll(/<aside class="note"[^>]*><strong>(.*?)<\/strong><p>(.*?)<\/p><\/aside>/g)];
    count += notes.length;
    const lines = notes.map(([, kind, text]) => `- [ ] **${kind}:** ${plainText(text.replace(/<!--.*?-->|<[^>]+>/g, ''))}`);
    return lines.length ? [`## ${pages.find((p) => p.slug === slug)?.title}\n\n${lines.join('\n')}\n`] : [];
  });
  return {
    count,
    text: `# Items to confirm before launch\n\nThis list is written by the build from the notes shown on the pages.\n\n${parts.join('\n')}`,
  };
}
