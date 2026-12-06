<p align="center"><img src="./public/assets/favicon/android-chrome-512x512.png" width="96" alt="Thalweg, the LeadOn monogram" /></p>

<h1 align="center">Valentin Virot · LeadOn</h1>

<p align="center">Portfolio of a ServiceNow Certified Technical Architect, AI expert and full-stack developer.<br /><a href="https://www.valentinvirot.fr">www.valentinvirot.fr</a></p>

<p align="center"><img src="./screenshot.jpg" alt="First screen of the portfolio: the name, the cartouche with the CV downloads and the isometric terrain of the career" /></p>

## What it is

A one-page, bilingual (French / English) personal site, designed as a **lunar survey sheet** ("Relevé lunaire"): the career is drawn as an isometric terrain where every certification, role and talk is a surveyed point, from 2020 to today, and the years ahead stay unsurveyed.

- **Hero**: name, positioning, and the terrain computed in the browser from the career milestones, with pins you can hover or browse with the keyboard.
- **Profile**, **certifications** (benchmark rows), **itinerary** (roles, certifications, events and talks, with filters), **open-source projects** loaded live from the GitHub API, and **contact**.
- **CV** in French and English, printed from the same brand system (see [CV](#cv)).

## Stack

- [Angular 22](https://angular.dev): standalone components, zoneless change detection, signals, `OnPush` everywhere.
- Static site generation: every page is prerendered at build time and hydrated incrementally in the browser (sections below the fold hydrate when they scroll into view). No Node server in production.
- Internationalisation with `@angular/localize`: French at `/`, English at `/en/`, one build per language.
- [Tailwind CSS v4](https://tailwindcss.com), mapped to the brand tokens: the design is written as utility classes in the templates; the only CSS outside utilities is the token file and the global focus ring (see `src/styles.css`).
- Self-hosted Archivo and Martian Mono fonts (SIL OFL).

## Getting started

Requirements: Node.js (version in `.nvmrc`) and npm.

```bash
npm ci
npm start
```

`npm start` runs `ng serve` on http://localhost:4200 (French). The development proxy (`proxy.conf.mjs`) starts an English server on port 4201 when needed and forwards `/en/` to it, so the FR / EN switch works with a single command. To serve only the English site: `ng serve --configuration en`.

| Script                                                       | What it does                                                                |
| ------------------------------------------------------------ | --------------------------------------------------------------------------- |
| `npm start`                                                  | Development server, both languages (see above).                             |
| `npm run build`                                              | Production build of both languages into `dist/leadon-portfolio/browser`.    |
| `npm run watch`                                              | Development build, rebuilt on change.                                       |
| `npm test`                                                   | Unit test runner (Vitest, through the Angular CLI); there are no specs yet. |
| `npm run cv`                                                 | Prints the two CV PDFs into `public/assets/files/` (needs Chrome or Edge).  |
| `npm run format` / `npm run format:check`                    | Prettier, with the Tailwind plugin that sorts the classes.                  |
| `npx ng extract-i18n --format json --output-path src/locale` | Refreshes `src/locale/messages.json` after a text change.                   |

## Build and hosting

`npm run build` writes a static site to `dist/leadon-portfolio/browser`: French at the root, English in `en/`. Host the folder as static files (any web server or static host). The `index.csr.html` files are client-only fallbacks; `robots.txt`, `sitemap.xml`, the favicons and the Open Graph images come from `public/`.

## Project structure

```text
brand/                 Brand system, shared by the site, the brand book and the CV
  tokens.css           Colours, fonts (@font-face), spacing: the single source of the tokens
  index.html           Brand book (open it in a browser), with brand.css, book.js and relief.js
  cv/                  Printable CV: index.html (?lang=fr|en), cv.css, cv.js, print.mjs
  assets/, fonts/      Monogram variants, portrait, self-hosted fonts
public/                Copied as is: favicons, CV PDFs, Open Graph images, robots.txt, sitemap.xml
src/
  index.html           Page shell, static meta tags
  styles.css           Tailwind entry: theme mapped to brand/tokens.css
  locale/              messages.json (extracted, French) and messages.en.json (English translations)
  app/
    app.ts|html        Page frame: sheet ruler (header), footer, fixed CV legend
    seo.ts             Title, description, canonical URL, Open Graph and schema.org data, per language
    home/              One folder per section: hero, about, certifications, itinerary, projects, contact
    shared/data/       Content: career.ts (terrain milestones), profile.ts (contacts, CV paths), github.ts
    shared/ui/         Reused building blocks: appButton, appCartouche, appSection, appSectionIntro
DESIGN.md              Design system: colours, typography, layout, components, do's and don'ts
PRODUCT.md             Audiences, positioning and brand commitments
AGENTS.md              Working rules for coding agents (CLAUDE.md points to it)
```

## Updating the content

- **A milestone on the terrain** (certification, role, event, talk): `src/app/shared/data/career.ts`.
- **The itinerary entries and their descriptions**: `src/app/home/itinerary/itinerary.ts`.
- **Certifications and accreditations**: `src/app/home/certifications/certifications.ts`.
- **Contacts, social links and CV file names**: `src/app/shared/data/profile.ts`.
- **Any visible text**: edit the French text in the template or the `$localize` string, add the English translation to `src/locale/messages.en.json` under the same `@@id`, then run `ng extract-i18n` (command above).

Hero tags are laid out at run time around the text: after changing the hero wording, check the terrain at a few widths (desktop, tablet, mobile).

## CV

The CV lives in `brand/cv/`: one A4 page per language, ink on paper as the brand requires for print, with a survey profile of the career drawn from the same milestones as the site. Content is in `brand/cv/cv.js`. Run `npm run cv` to print `public/assets/files/CV_Valentin_Virot_2027_FR.pdf` and `..._EN.pdf` with headless Chrome (set `CHROME_PATH` if Chrome or Edge is not found).

## Brand

The visual identity, "Relevé lunaire", is documented in [DESIGN.md](DESIGN.md) and shown in the brand book, `brand/index.html`: void and regolith greys, one acid-green neon for tracing and for the primary action, Archivo whose width axis carries the hierarchy, Martian Mono for dates and codes, square corners, and the Thalweg monogram.

## Reuse

The code is public: you can fork it for your own site. Please credit me somewhere in your site or code. The brand (name, monogram, portrait and CV content) stays mine.

Questions: [contact@valentinvirot.fr](mailto:contact@valentinvirot.fr) or [LinkedIn](https://www.linkedin.com/in/valentinvirot).
