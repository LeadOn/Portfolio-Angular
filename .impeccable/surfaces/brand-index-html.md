---
version: 1
slug: "brand-index-html"
primary_target: "brand/index.html"
related_targets: []
---

# Surface brief: brand/index.html — Brand book & design system "Le Relevé"

Scope: the personal-brand design system for Valentin Virot (handle LeadOn), as a self-contained brand book page. It defines identity (mark, avatar, voice), tokens (colour, type, space, grid, motion), components (cartouche, waypoint, benchmark, buttons, nav, profile), and applications (portfolio first viewport, LinkedIn banner and avatar, CV header, talk slide, event badge). Mode: Persuade (the book opens by showing the portfolio's first viewport at work; the system sections that follow are Read-grade).

Audience: Valentin first (to adopt and implement), then anyone he shares it with (designer, recruiter curious about the craft). Action: adopt the system; the opening demonstrates the portfolio's real actions (CV FR / CV EN, contact).

Proof: real facts only (PRODUCT.md Evidence on Hand). Trend research (Dec 2026) grounds choices: avoid Inter/Poppins, bento, skill bars, gradient blobs, AI avatars.

## Direction contract

THESIS: Valentin's career drawn as a topographic survey sheet: every claim is a surveyed, dated, coded point on one grid, and "LeadOn" is the one who leads the way across it. Refuses the generic dev portfolio (bento grid, skill bars, cyan/purple glow on black): here the neon is cartographic, it draws terrain, contours and survey markers, never decoration.

OWN-WORLD: Lunar survey at night, rendered in neon (user pin: Moon cartography + cyberpunk neon + isometric + modern; materials translated from the aqua lake, structure kept). Near-black void ground (#0B0D10) and regolith greys (#12151A → #E8EAEC); one dominant neon (acid green #C2FF3D or amber #FFB020, A/B switchable) for the geodetic marker, primary action, terrain mesh and focus; the other neon as secondary data. Archivo variable only, width axis as hierarchy (wide tracked capitals = massifs/montes, italic = maria/secondary voice, condensed = labels); Martian Mono only for coordinates, dates and codes. Hairline contours (LOLA-style), index contour every fifth, carroyage ticks, cartouche boxes with double rule. Restrained neon glow on lines only (user-requested).

STORY: The visitor sees who (name as a massif), what level (CTA, hackathon win as the summit of a real elevation profile), and how to reach (cartouche actions). Valentin understands every token, sees each component in its states, and leaves with copy-ready CSS tokens and assets.

FIRST VIEWPORT: Near-black field; top: sheet ruler "Feuille VV-2027 · Relevé lunaire" with neon toggle; upper-left: "VALENTIN VIROT" wide tracked display ~5rem, role line italic, positioning sentence; upper-right: cartouche (mark, name, CV FR / CV EN primary in neon, contact); lower 55%: an isometric wireframe lunar terrain block whose long axis is time (2020 → 2031, 1 column = 1 year), cratered plains lit by a low sun from the left with neon crater rims and LOLA-style contours, rising to a summit at the 2026 hackathon win, with neon benchmark pins (CSA, CIS-ITSM, CAD, CIS-CSM, CTA, Hackathon) standing on it; beyond 2027 the mesh is flat and dotted: terrain non relevé.

FORM: assigned direction "Le Relevé" (topographic survey), position 7 of 7 on the ordered grounded list; seed:287a57e015f8bc54; materials translated under the user's pin quoted: "quelque chose très spatial (type cartographie d'une planète type mars ou d'un satellite comme la lune)" and "j'adore les styles très cyberpunk, neon, isometric, le tout moderne"; chosen: La Lune, terrain 3D en hero. Signature interaction: pointer/keyboard over the terrain pins reads out date, code and altitude in a HUD readout (upper right on desktop, under the terrain on mobile); the mesh is swept once, from 2020 to now, like a passing survey laser, and pins rise as the sweep reaches them; avatar is a neon cross-section portrait computed from the real photo. Reduced motion shows the final state.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
- Bilingual switch for the portfolio itself (system defines both voices; implementation in Angular is a later task).
- Professional photo shoot to refresh the portrait (current asset is usable).
