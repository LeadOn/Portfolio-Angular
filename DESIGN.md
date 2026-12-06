---
name: Relevé lunaire
description: Valentin Virot (LeadOn), personal brand 2027. A career drawn as a lunar survey sheet at night, rendered in neon.
colors:
  void-950: "#07080A"
  void-900: "#0B0D10"
  regolith-850: "#12151A"
  regolith-800: "#1A1E24"
  regolith-700: "#2A3038"
  regolith-500: "#4A525C"
  regolith-400: "#7C8590"
  regolith-300: "#9AA1A9"
  regolith-200: "#C4C9CE"
  regolith-100: "#E8EAEC"
  regolith-50: "#F5F6F7"
  acid-400: "#C2FF3D"
  acid-600: "#8FCC12"
  acid-900: "#2B3D05"
  amber-400: "#FFB020"
  amber-600: "#D98A00"
  amber-900: "#3D2700"
  alert-400: "#FF5A47"
  light-up: "#FFFFFF"
typography:
  massif:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 1.2rem + 4.6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 125"
  region:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 1.2rem + 2.4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  place:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.05rem + 0.7vw, 1.625rem)"
    fontWeight: 650
    lineHeight: 1.2
    fontVariation: "'wdth' 100"
  mare:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.15rem, 1rem + 0.8vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.35
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.35vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'kern', 'liga'"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 75"
  spot:
    fontFamily: "Martian Mono, ui-monospace, Cascadia Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "'tnum'"
rounded:
  none: "0"
  marker: "2px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "24px"
  space-6: "32px"
  space-7: "48px"
  space-8: "64px"
  space-9: "96px"
  space-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.acid-400}"
    textColor: "{colors.void-900}"
    rounded: "{rounded.marker}"
    padding: "0.7rem 1.1rem"
    height: "2.875rem"
  button-primary-hover:
    backgroundColor: "{colors.light-up}"
    textColor: "{colors.void-900}"
  button-primary-amber:
    backgroundColor: "{colors.amber-400}"
    textColor: "{colors.void-900}"
    rounded: "{rounded.marker}"
    padding: "0.7rem 1.1rem"
    height: "2.875rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.regolith-100}"
    rounded: "{rounded.marker}"
    padding: "0.7rem 1.1rem"
    height: "2.875rem"
  button-secondary-hover:
    backgroundColor: "{colors.regolith-100}"
    textColor: "{colors.void-900}"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.amber-400}"
    typography: "{typography.mare}"
    padding: "0.7rem 0.2rem"
  button-disabled:
    backgroundColor: "{colors.regolith-800}"
    textColor: "{colors.regolith-400}"
    rounded: "{rounded.marker}"
  input-field:
    backgroundColor: "{colors.regolith-800}"
    textColor: "{colors.regolith-100}"
    rounded: "{rounded.marker}"
    padding: "0.7rem 0.8rem"
    height: "2.875rem"
  nav-link:
    textColor: "{colors.regolith-300}"
    typography: "{typography.label}"
    padding: "0.55rem 0.4rem"
  nav-link-current:
    textColor: "{colors.regolith-100}"
  chip:
    textColor: "{colors.acid-400}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.6rem"
  benchmark-code:
    textColor: "{colors.acid-400}"
    typography: "{typography.spot}"
    rounded: "{rounded.none}"
    padding: "0.12rem 0.4rem"
  cartouche:
    backgroundColor: "{colors.regolith-850}"
    textColor: "{colors.regolith-100}"
    rounded: "{rounded.none}"
  pin-tag:
    backgroundColor: "{colors.void-950}"
    textColor: "{colors.regolith-100}"
    typography: "{typography.spot}"
    padding: "0.2rem 0.45rem"
  hud-readout:
    backgroundColor: "{colors.void-950}"
    textColor: "{colors.regolith-200}"
    padding: "0.6rem 0.8rem"
    width: "19rem"
---

# Design System: Relevé lunaire

Source of truth: `brand/tokens.css` (tokens) and `brand/brand.css` (components), shipped in the brand book `brand/index.html`. The printable CV (`brand/cv/`, ink on paper, one A4 page per language) uses the same tokens; `npm run cv` prints it with headless Chrome into `public/assets/files/`. The portfolio app under `src/` (Angular 22, standalone and zoneless) imports `brand/tokens.css` directly and builds every component with Tailwind CSS v4 utilities in the templates: `src/styles.css` maps the tokens to the theme (`@theme inline`, so `bg-neon`, `text-region`, `px-margin`, `max-md:` all read the brand), and the only CSS written outside utilities is the token file itself (font faces, shared with the brand book and relief.js) and the global focus ring. Reused pieces are Angular building blocks, not CSS classes: `a[appButton]` (button variants), `aside[appCartouche]`, and the `section[appSection]` / `div[appSectionIntro]` section layout. The page is prerendered at build time (one HTML file per language) and hydrated incrementally.

## Overview

**Creative North Star: "The Lunar Survey Sheet"**

Valentin's career is drawn as a topographic survey of the night side of the Moon. Every claim is a surveyed, dated, coded point on one grid. The page is a single map sheet: a sheet ruler across the top, a cartouche holding the name and the actions, a legend of conventional signs, a carroyage where one column is one year. "LeadOn" is the one who leads the way across the terrain.

The neon is cartographic, not decorative. It draws terrain mesh, index contours, crater rims, survey markers and the one action that matters (the CV). Night and regolith hold roughly nine tenths of any surface; neon is never a flat fill behind content. Depth comes from an isometric wireframe terrain lit by a low sun from the left, with LOLA-style hairline contours, not from stacked cards. Imagery is computed in the browser from real data (terrain, contours, ridgeline portrait from the real photo); nothing is generated.

Density is that of a well-set map legend: hairline-ruled rows, generous section padding, a 68ch reading measure. Lists replace card grids: a certification is a benchmark row, a job is a waypoint on a dashed trajectory.

**Key Characteristics:**
- Near-black cold void ground, never pure #000, with a slightly cold regolith grey ramp.
- One dominant neon and one secondary neon, swappable as a pair (acid green / amber A/B, still open).
- One variable family, Archivo, whose width axis carries hierarchy the way map lettering does; Martian Mono only for codes, dates and measurements.
- Square corners everywhere; a 2px marker radius only on small controls.
- Hairlines, index lines every fifth, double-ruled cartouches, carroyage ticks.
- Glow on lines and marks only, never on text.
- One signature motion: the terrain is swept once like a survey laser; content is visible by default.

## Colors

A lunar night palette: cold void and regolith greys carry the page, two neons trace the survey, one alert red exists only for errors.

### Primary
- **Survey Neon, variant A: Acid Phosphor** (acid-400): the default dominant neon (`--neon`). Terrain mesh and year lines, index contours, crater rims, the monogram triangle, the primary button (CV), focus rings, selection, the current-section underline, benchmark codes, chips. Deep step acid-600 for ramps, acid-900 as its shadow tone.
- **Survey Neon, variant B: Monitor Amber** (amber-400): the alternative dominant neon, applied with `html[data-neon="amber"]`. Same roles as above. Deep step amber-600, shadow amber-900.

The neon choice is **pending the owner's decision**. The book presents both as an A/B: acid is the more memorable, more "cyber" option (16.4:1 on void) but sits close to ServiceNow green; amber is warmer, more "space mission", and distances the brand from the platform (10.6:1 on void). Whichever wins, the other becomes the secondary neon. Do not hard-code either as final; build against `--neon` / `--neon-2`.

### Secondary
- **Secondary Neon** (`--neon-2`: amber-400 under A, acid-400 under B): small-surface data voice. Dates on benchmarks and waypoints, italic secondary voice (role line, "aka LeadOn" handle), the summit pin (hackathon), the trajectory's dashed line, year ticks on the carroyage, text links.

### Tertiary
- **Alert Ember** (alert-400): form errors and strike-throughs in the voice table. Nothing else; it is not a brand colour.

### Neutral
- **Lunar Night** (void-900): page ground, and the text colour on neon fills.
- **Deep Void** (void-950): sheet ruler, HUD readout, pin tags, code blocks, demo stages.
- **Regolith Panel** (regolith-850): alternating section panels, cartouches, badges.
- **Regolith Field** (regolith-800): input fields and disabled buttons.
- **Regolith Hairline** (regolith-700): 1px dividers between rows and sections.
- **Regolith Rule** (regolith-500): cartouche inner rules, segmented-control borders, chip-plain borders, quiet contour lines; also secondary text on the light paper sections.
- **Regolith Faint** (regolith-400): tertiary text, placeholders, planned/unsurveyed states.
- **Regolith Muted** (regolith-300): secondary text on void (7.3:1).
- **Regolith Text** (regolith-200): running paragraph text and 2px header rules above lists.
- **Regolith Bright** (regolith-100): headings and primary text on void (16:1).
- **Paper** (regolith-50): light sections and print grounds, where the mark goes to full ink.
- **Light-up White** (light-up): the hover state of the primary button only ("the light rises").

### Named Rules
**The Nine-Tenths Night Rule.** Void and regolith hold about 92% of a typical surface (void 62%, regolith 30%); dominant neon about 6%, secondary neon about 1.5%, alert under 1%. Neon is never a background flat behind content; it traces, marks, or carries the primary action.

**The Neon Pair Rule.** The two neons always travel as a pair through `--neon` and `--neon-2`. Components reference the semantic variables, never a raw acid or amber value, so the pending A/B decision is one attribute away.

**The Ink on Paper Rule.** On light grounds (paper sections, CV, print) the neon does not print: the mark and all accents switch to full ink (void-900 / regolith-500 / regolith-700).

## Typography

**Display Font:** Archivo variable (wght 100–900, wdth 62–125), with Helvetica Neue, Arial
**Body Font:** Archivo variable, same family
**Label/Mono Font:** Martian Mono (wght 100–800), with ui-monospace, Cascadia Mono

**Character:** One self-hosted OFL family does all the lettering, as on a lunar chart: wide tracked capitals for massifs, a regular width for places and text, italic for the maria and the secondary voice, condensed caps for legends. Martian Mono is the surveyor's annotation hand, reserved for the numbers.

### Hierarchy
- **Massif** (800, wdth 125, uppercase, tracking 0.06em, 2.6rem → 5.25rem fluid, line-height 1.02): the name only, in the hero, the banner, the badge, the CV head. Max 12ch.
- **Region** (700, wdth 112, 1.9rem → 3.25rem, line-height 1.05, tracking -0.01em): section titles.
- **Place** (650, wdth 100, 1.25rem → 1.625rem, line-height 1.2): sub-headings, component names, figure captions' titles.
- **Mare** (italic 400, 1.15rem → 1.6rem in the hero): the secondary voice: role line, handle, subtitles. Coloured with the secondary neon on dark, regolith-500 on paper.
- **Lead** (400, 1.0625rem → 1.3125rem, line-height 1.5, max 50ch): the hero positioning sentence.
- **Body** (400, 1rem, line-height 1.6, max 68ch): running text, regolith-200 on void.
- **Label** (600, wdth 75, uppercase, tracking 0.1em, 0.875rem): navigation, chips, cartouche keys, legend captions and status lines. Never placed as an eyebrow above a heading.
- **Spot** (spot height; Martian Mono 400, 0.75rem, tabular numerals): dates, certification codes, coordinates, measurements, token names, sheet references.

### Named Rules
**The Width Is Hierarchy Rule.** Hierarchy is set with the width axis first (125 → 112 → 100 → 75), then weight and scale. No second display family, no "futuristic" costume face; the cyberpunk comes from the neon and the terrain.

**The Mono Is Measurement Rule.** Martian Mono only for codes, dates and measurements. Sentences, names and headings are never set in mono.

## Layout

A 12-column carroyage inside a 90rem sheet, with fluid gutters (1rem → 2rem) and margins (1.25rem → 4rem). Sections stack as full-bleed bands alternating void and regolith panel (with one paper band for identity), each with fluid block padding of 4.5rem → 8rem and a hairline below. A section head places the region title on 7 columns and its standfirst on the remaining 5 (max 46ch).

**The One Column, One Year Rule.** On anything that shows time (hero terrain, itinerary, banner, carroyage), one column is one year, 2020 → 2031; years ahead of now are drawn flat, dashed and labelled as unsurveyed terrain.

The sheet ruler is sticky (3.25rem plus an 8px tick strip: minor ticks every 10px, major every 100px). Spacing follows a 4px base (4, 8, 12, 16, 24, 32, 48, 64, 96, 128).

Responsive behaviour, observed:
- ≥ 1100px: hero name on 8 columns, cartouche on 4, terrain full width below, HUD readout upper right.
- 860–1100px: name on 7 columns, cartouche on 5.
- < 860px: the ruler drops its nav and title text; the hero reflows to name → role → terrain → cartouche (actions only, key list hidden) → pitch → meta, so who / level / reach stay in the first screen; the HUD sits under the terrain; grids collapse to one column and the carroyage to 6.
- ≤ 1520px the ruler title shortens to its mono sheet code.

## Elevation & Depth

Flat by default. Depth belongs to the terrain, not to the interface: an isometric wireframe block, shaded per facet by a low sun from the left (night to regolith shade), with neon year lines, LOLA-style contours (faint every level, index every fifth) and lit crater rims. Interface surfaces separate by tonal steps (void-950 / void-900 / regolith-850 / regolith-800) and hairlines.

### Shadow Vocabulary
- **Cartouche lift** (`box-shadow: 0 24px 48px -20px rgb(0 0 0 / 0.7), 0 2px 6px rgb(0 0 0 / 0.4)`): the cartouche and the fixed legend only, the two boxes that sit "on" the sheet.
- **Line glow** (`filter: drop-shadow(0 0 3px color-mix(in srgb, var(--neon) 55%, transparent))`): pin stems and feet; the canvas uses the same 3–4px neon blur at 55% on index contours, crater rims, year lines and the terrain's front edge.

### Named Rules
**The Glow on Lines Only Rule.** Neon glow is applied to strokes and marks (contours, rims, stems, the scan line), never to text blocks, the monogram, or filled panels.

## Shapes

Square corners: the sheet is a plane, not a stack of cards. A 2px marker radius exists only on small controls (buttons, inputs). Borders are hairlines (1px) for structure and 2px for index rules: the 2px regolith-200 top rule over every list or legend, the 2px neon underline of the current nav item. The cartouche is a double rule: a 2px regolith-200 border plus a 1px regolith-500 outline offset by 3px. Dashed strokes mean "planned / unsurveyed" (pins, codes, the trajectory). Circles appear only for avatars and the badge's punched hole.

The monogram, **Thalweg**, is four nested, strictly parallel V contour lines (slope 0.56) drawn as a valley floor seen from above: three inner lines at 2.6 units in regolith-100, the outer index contour at 5 units in neon, on a 64-unit square (`assets/mark.svg`, `mark-amber.svg`, `mark-ink.svg` for paper, `mark-compact.svg` as the void-900 favicon tile). Clear space is one contour step (8 of 64 units); minimum size 20px on screen, 6mm in print. On light grounds the outer line goes to full ink with the rest. It is never skewed, flipped, re-counted (no lines added or removed), haloed, or placed next to a ServiceNow or employer logo.

The only avatar is the **real photo** (`assets/portrait.webp`), everywhere: LinkedIn, CV, badges, GitHub, YouTube, talk slides. Square crop, face in the upper third, nothing important outside the circle the platforms cut; it must stay legible down to 40px. No retouched, stylised, illustrated or computed avatar.

## Components

### Buttons
Tactile survey controls: solid neon for the action that counts, outline for contact, italic link for the rest.
- **Shape:** marker corners (2px), 2px border in the fill colour, min height 2.875rem, padding 0.7rem 1.1rem, Archivo 650 at 0.95rem, 1rem icon with a 0.55rem gap.
- **Primary:** neon fill, void text. Used for CV downloads.
- **Hover / Focus:** fill and border go to white ("the light rises"), 200ms snap easing; active nudges 1px down; focus is a 2px neon outline at 3px offset.
- **Secondary:** transparent with a regolith-200 border and regolith-100 text; hover inverts to regolith-100 fill and void text.
- **Link:** italic 500 in the secondary neon, underlined at 0.25em; hover turns regolith-100 with a 2px underline. On paper it goes to void ink.
- **Disabled:** regolith-800 fill, regolith-700 border, regolith-400 text.

### Chips (layers)
- **Style:** square, 1px border, condensed uppercase label at 0.75rem. Neon (platform topics), secondary neon (engineering stack), plain regolith-500 border with regolith-200 text (other).
- **State:** static tags; no selected state is defined.

### Cards / Containers
No card grid. The containers are the **Cartouche** (regolith-850, double rule, cartouche lift; a head with mark, wide-caps name and italic handle; a key/value list with condensed keys and mono values; an action grid: two primaries side by side, the secondary full width) and **demo stages** (void-950, 1px hairline border, 1.5rem–2rem padding).

### Inputs / Fields
- **Style:** regolith-800 fill, 1px regolith-500 stroke, 2px radius, min height 2.875rem; label always visible above (600, 0.92rem), help text below in regolith-300.
- **Focus:** 2px neon outline at 1px offset and a neon border; caret in neon.
- **Error:** 2px alert border and alert help text that names the problem and the fix.

### Navigation
- **Sheet ruler:** sticky void-950 bar with the mark and the sheet title, condensed uppercase links at 0.82rem in regolith-300; hover regolith-100; current item regolith-100 with a 2px neon underline. Right side holds segmented toggles (mono 0.72rem, 1px regolith-500 border, pressed state is a neon fill with void text) for neon and language. Below 860px the link list is hidden.

### Benchmark row (signature)
Replaces the badge wall. A grid row: state symbol (geodetic point), the official code boxed in 1px neon mono, title with a muted sub-line, date in mono secondary neon. Planned rows go dashed and regolith-300.

### Waypoint trajectory (signature)
The experience timeline as a dashed 2px secondary-neon line with map symbols as nodes: summit (achievement), base (job), observatory (event, lighter weight, one line). Date column in mono secondary neon.

### Terrain pins and HUD readout (signature)
Benchmark pins stand on the isometric terrain: a mono tag in a 1px neon frame on void-950, a 1px glowing stem fading to 20%, a 7px rotated-square foot. Hover, focus or press fills the tag with neon. The summit pin uses the secondary neon; planned pins are dashed regolith-400. Pointer or keyboard selection writes date, code and altitude into the HUD readout (void-950, hairline border, 19rem, upper right; under the terrain on mobile; `aria-live`).

### Map symbols
A legend of conventional signs on a 24 grid, one stroke weight (1.5–1.7), neon filling only the marker of each sign: geodetic point (certification), summit (distinction), base (role), observatory (event), signal (open-source repository), trajectory (next step). States: surveyed (filled), in progress (dashed with neon dot), targeted (outline in regolith-400). Social networks are plain text links ("LinkedIn ↗"), no logos.

### Ouvrage row (GitHub project)
Loaded live from the GitHub API. Hairline row with name, description and a mono language tag in secondary neon; hover tints the row with 8% neon and eases its inline padding in (420ms survey easing). Loading, empty and error states are required.

### Motion
One signed moment: the hero terrain is swept once from 2020 to now in 1800ms (expo-out), pins rising as the scan front reaches them; then only the readout moves. Content is visible by default, nothing fades in on scroll, and `prefers-reduced-motion` shows the final surveyed state. Durations: instant 120ms (presses, toggles), quick 200ms (hover, colour, readout), move 420ms (fixed legend, row opening), scan 1800ms. The terrain stays a 2D canvas, no Three.js.

## Do's and Don'ts

### Do:
- **Do** reference `--neon` and `--neon-2` in every component, so the pending acid / amber decision stays a single `data-neon` attribute.
- **Do** keep neon to tracing, marking and the one primary action (CV); about 6% of a surface for the dominant neon, 1.5% for the secondary.
- **Do** set hierarchy with Archivo's width axis: wdth 125 wide tracked capitals for the name, 112 for section titles, 100 for text, 75 for labels.
- **Do** use Martian Mono for codes, dates and measurements only, with tabular numerals.
- **Do** map time to the grid: one column is one year; draw the future flat and dashed as unsurveyed terrain.
- **Do** show proof as benchmark rows and waypoints, with third-party marks (ServiceNow, Yunit, certification badges) only as proof in the detail, never in the identity.
- **Do** compute imagery from real data (terrain, contours); the only portrait is the real, unprocessed photo.
- **Do** switch to full ink on paper and print.

### Don't:
- **Don't** use neon as a flat background panel or apply glow to text or to the monogram.
- **Don't** use pure #000 for the ground; the night is void-900.
- **Don't** round containers or build card grids, bento grids or skill bars; corners stay square, 2px only on small controls.
- **Don't** introduce a second display face, Inter, Poppins, or a "futuristic" costume face.
- **Don't** set sentences or headings in Martian Mono.
- **Don't** fade sections in on scroll or make text wait for an animation.
- **Don't** place the monogram next to a ServiceNow or employer logo, skew it, or halo it.
- **Don't** use generated imagery, AI avatars, or any stylised or processed version of the photo.
- **Don't** use alert red for anything but errors and strike-throughs.
