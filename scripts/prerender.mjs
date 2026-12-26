// Last step of "npm run build": writes each page as a ready-made HTML file, plus sitemap.xml and REVIEW.md.
import { existsSync, rmSync, writeFileSync } from 'node:fs';
import { render, slugs, sitemap, reviewList } from '../.ssr/entry-server.js';

const root = new URL('../', import.meta.url);
const html = slugs.map((slug) => [slug, render(slug)]);
for (const [slug, page] of html) writeFileSync(new URL(`dist/${slug}.html`, root), page);
writeFileSync(new URL('dist/sitemap.xml', root), sitemap());
const { text, count } = reviewList(html);
writeFileSync(new URL('REVIEW.md', root), text);
if (!existsSync(new URL('dist/assets/style.css', root))) throw new Error('The stylesheet is missing from the build');
rmSync(new URL('.ssr', root), { recursive: true, force: true });
console.log(`${html.length} pages built, ${count} items to confirm (see REVIEW.md)`);
