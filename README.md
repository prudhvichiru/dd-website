# Dementia Diagnostics website

A 16-page website built with React, TypeScript and CSS, using Vite. Needs Node 22.12 or later.

| Command | What it does |
|---|---|
| `npm install` | Installs the packages. Run once. |
| `npm run dev` | Runs the site at http://localhost:5180 and updates as you edit |
| `npm run build` | Checks the types, then writes the finished website to `dist/` |

The build writes a ready-made HTML file for each page, so pages load quickly and search engines can read them. Upload everything in `dist/` to any web host. Do not edit `dist/` directly: each build replaces it.

## Making changes

| To change | Edit |
|---|---|
| Clinics, specialists, services, menu, phone, email | `src/data/site.ts` |
| Page wording | `src/pages/` (one file per page) |
| Header, footer, forms and other shared parts | `src/components/` |
| Colours, type and layout | `src/styles/style.css` |
| Photos | `public/assets/img/` (keep the same file names) |

**Add a page:** create it in `src/pages/`, then add it to the list in `src/pages/index.ts`.

**Add a clinic or specialist:** add an entry to `locations` or `specialists` in `src/data/site.ts`. The footer, contact page, forms and profiles update themselves. Page copy that names Tugun needs a manual edit.

## Before launch

1. **Resolve `REVIEW.md`.** It lists every fact, clinical detail and legal section that still needs approval. Then set `showReviewNotes` to `false`.
2. **Turn on the forms.** Set `formEndpoint` to a secure address that accepts a JSON POST. It will receive health information, so choose a service the clinic's privacy adviser approves. Until then, forms say clearly that nothing was sent.
3. **Turn on Halyard Display.** Set `adobeFontsId` to an Adobe Fonts project that includes it, with weights 400, 500 and 600. Until then the site loads Hanken Grotesk, a similar free font, from Google Fonts. Before launch, consider hosting it on the website so visitor IP addresses are not shared with Google.
4. **Replace the photos.** The current ones are low-resolution comps from the brand files and need licensed originals.
