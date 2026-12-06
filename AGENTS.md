# AGENTS.md

Working rules for coding agents on this repository: the portfolio of Valentin Virot (LeadOn), www.valentinvirot.fr. Read [README.md](README.md) for the overview and the commands, [DESIGN.md](DESIGN.md) before any visual change, and [PRODUCT.md](PRODUCT.md) before writing copy.

## Working with the owner

- The owner writes in French: answer in French. Code, comments, commit messages and docs are in English.
- Use neutral wording or they/them for the owner.
- Never commit, push or open a pull request without being asked.
- **No AI attribution, anywhere**: no `Co-Authored-By` line, no "Generated with …" mention, in commits, commit messages, pull requests or comments.
- Never publish the owner's work email. The public contact is `contact@valentinvirot.fr`.
- Do not invent facts about the career (clients, metrics, talks, dates). Content comes from the owner, `PRODUCT.md` or the existing data files; ask when something is missing.

## Commands

```bash
npm ci                 # install
npm start              # dev server, http://localhost:4200 (FR) and /en/ through the proxy
npm run build          # static build of both languages into dist/leadon-portfolio/browser
npm run format         # Prettier (with the Tailwind class sorter)
npx ng extract-i18n --format json --output-path src/locale   # after any text change
npm run cv             # print the CV PDFs (headless Chrome)
```

Before handing work back: `npm run build` passes, `npm run format:check` is clean, and the change is checked in a browser in both languages.

- The owner often keeps `ng serve` running on port 4200 (and the English one on 4201). Never stop it: test on other ports.
- Run two Angular dev servers one after the other, not at the same time: they share the Vite dependency cache.

## Angular

- Angular 22, standalone components, **zoneless**, signals. Every component is `ChangeDetectionStrategy.OnPush`.
- Use `signal`, `computed`, `input()`, `viewChild()` / `viewChildren()` and `inject()`. Do not add NgModules, Zone.js, constructor-parameter injection or `@Input()` / `@ViewChild()` decorators (a constructor is fine for `afterNextRender` and effects).
- Templates use the built-in control flow (`@if`, `@for` with `track`, `@defer`), never `*ngIf` / `*ngFor`.
- The site is **prerendered** (`outputMode: static`) and hydrated incrementally (`@defer (hydrate on viewport)` in `home.html`). Browser APIs (`window`, `document` measurements, `ResizeObserver`, canvas) only run in `afterNextRender` or event handlers, never during render.
- One folder per section in `src/app/home/` (`name.ts` + `name.html`); reused pieces in `src/app/shared/ui/` (`a[appButton]`, `aside[appCartouche]`, `section[appSection]`, `div[appSectionIntro]`); content in `src/app/shared/data/`.

## Styling: Tailwind only

- The design is written as **Tailwind CSS v4 utilities in the templates**. Do not add component CSS, `styles:` blocks or new global CSS.
- The only CSS outside utilities is `brand/tokens.css` (tokens and `@font-face`) and the focus ring in `src/styles.css`; each block there says why it cannot be a class. Anything new outside utilities needs the same written justification.
- Class names must appear **literally** in the source (Tailwind scans the files): no string concatenation that builds a class name. Variant lookups are objects of full class strings (see `TONES` in `hero.ts`).
- Colours, fonts and sizes come from the theme mapped in `src/styles.css` (`bg-neon`, `text-regolith-200`, `text-region`, `max-md:` …). No raw hex values, no default Tailwind palette (it is removed).
- Breakpoints are the brand's: `xs` 420px, `md` 860px (mobile layout, the threshold `hero.ts` also uses), `lg` 1100px.

## Design rules (from DESIGN.md)

- Neon traces, marks and carries the primary action (the CV); it is never a background flat. Glow on lines only, never on text.
- Hierarchy through Archivo's width axis; Martian Mono only for dates, codes and measurements.
- Square corners (2px only on small controls); no card grids, no skill bars.
- The only portrait is the **real photo**, unprocessed: no stylised, illustrated or generated avatar.
- On paper and in print (the CV), no neon: everything in ink.

## Text and translation

- Every visible text goes through i18n with a custom ID: `i18n="@@section.key"` in templates, `` $localize`:@@section.key:Texte français` `` in TypeScript. French is the source language.
- After adding or changing a text: write the English version in `src/locale/messages.en.json` under the same ID, then run `ng extract-i18n` (command above) to refresh `src/locale/messages.json`. The two files must list the same IDs.
- Meta title, description, Open Graph and schema.org data are in `src/app/seo.ts`; `src/index.html` holds the static French description.

## Content changes that touch several places

- **A career milestone**: `src/app/shared/data/career.ts` (terrain), `src/app/home/itinerary/itinerary.ts` (itinerary), and the CV content in `brand/cv/cv.js`; then reprint the CV.
- **Hero text** (role, pitch): the terrain tags avoid the text, so check the hero at several widths (around 1440, 1280, 1000 and 390px) for tags shrunk to dots or overlapping. Then regenerate the Open Graph images `public/assets/img/og-fr.jpg` and `og-en.jpg`: 1200×630 JPEG screenshots of the first screen of each language.
- **Positioning wording**: keep the hero, `seo.ts`, `src/index.html`, the About section, the contact text, `brand/index.html`, `PRODUCT.md` and the CV consistent.
- **CV file names**: `src/app/shared/data/profile.ts`, the `cv.localFile` translation, `brand/cv/print.mjs`, `brand/index.html` and `PRODUCT.md`.

## CV

- Source: `brand/cv/` (`index.html?lang=fr|en`, `cv.css`, `cv.js` with the content of both languages). It uses `brand/tokens.css` and must fit on **one A4 page** per language.
- `npm run cv` prints `public/assets/files/CV_Valentin_Virot_2027_FR.pdf` and `_EN.pdf`. After a change, open both PDFs and check that each is a single page and that nothing is cut.
- Keep the layout free of positioned boxes in the reading flow, so the PDF text reads in document order for applicant tracking systems.

## Files not to commit

`dist/`, `.angular/`, `.playwright-mcp/`, `.claude/settings.local.json`, `.claude/launch.json` and other local tool state.
