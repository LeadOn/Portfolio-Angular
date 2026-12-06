# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, weighted equally (confirmed: "mix des trois"):

- **Hiring decision-makers** (recruiters, engineering/practice managers, CTOs) evaluating Valentin for a senior role: Enterprise / Principal / Technical Architect, Head of ServiceNow practice. They skim in under a minute, look for proof of seniority, then download the CV.
- **Clients and partners** (end clients, ESN / consultancies) looking for a ServiceNow CTA who can architect, build and sell. They want certifications, references, and a fast contact path.
- **The ServiceNow and dev community** (LinkedIn, YouTube, events such as Knowledge, World Forum, AI Summit). They come for content, talks and open-source projects.

## Product Purpose

Personal brand and portfolio of Valentin Virot (handle: LeadOn), live at https://www.valentinvirot.fr. It exists to step up his career in 2027: move from "consultant with a nice site" to a recognised senior architect profile, open to roles, missions and speaking. Success: a visitor understands within one screen who he is, what level he operates at, and how to reach him; CV downloads and contact requests increase.

## Positioning

A blend of three angles, none dropped (confirmed: "mix des 3"):

1. **AI, from ServiceNow Otto to the whole market**: expert in Otto and all of the ServiceNow platform’s AI, and in the leading solutions on the market, picking the best-optimised model and agent harness for each use case. Certified Technical Architect, Innovation Lab Manager, winner of the ServiceNow AI Hackathon 2026 (alongside Bouygues Telecom). The architect who lands AI in the enterprise.
2. **Architect who still codes**: ServiceNow plus .NET / C#, Azure, Docker / Kubernetes, full-stack diploma. A bridge between platform and engineering.
3. **Innovation and consulting**: turns ideas into demos, POCs and presales material (Innovation Lab, presales accreditations, hackathons).

## Operating Context

- Visitors arrive mostly from LinkedIn, CVs, event badges / QR codes, GitHub and YouTube; a large share on mobile.
- The CV (PDF, FR and EN) is the main conversion artefact, alongside email contact.
- Projects are loaded live from the GitHub API (user LeadOn).
- The brand must also work outside the site: LinkedIn banner and avatar, YouTube, CV PDF, slides for talks, event badges.

## Capabilities and Constraints

- Stack: Angular 22 (i18n FR at /, EN at /en/), standalone + zoneless + signals, design written only in Tailwind CSS v4 utilities, theme mapped to brand/tokens.css (see the comments in src/styles.css for the two justified non-utility pieces); static hosting.
- Sections today: hero (isometric career terrain with pins and HUD readout), profile (three angles and technical layers in years), certifications and accreditations, itinerary (roles, certifications, events and talks, with filters), GitHub projects, contact; CV downloads (FR / EN) in the cartouche, the header and a fixed legend.
- **Bilingual FR / EN** (confirmed, implemented): French at `/`, English at `/en/`, one prerendered build per language.
- Employer context: currently at Yunit (Senior Consultant since Jan 2024, Innovation Lab Manager since Apr 2024). Previously IN-IT (2020-2022).

## Brand Commitments

- **Name** (confirmed): "Valentin Virot" is the primary signature; "LeadOn" is kept as a linked handle / monogram signature, not the headline brand.
- Existing assets: portrait photo `public/assets/img/avatar.jpg`, favicon set `public/assets/favicon/`.
- ServiceNow, Yunit and certification logos are third-party marks: show them as proof, never as part of Valentin's own identity.
- **Aesthetic preference (stated by Valentin, binding, Dec 2026):** he loves cyberpunk, neon, isometric and resolutely modern styles; he prefers a "spatial" planetary-cartography world (chose the Moon) over a terrestrial aqua palette; wants an isometric 3D terrain in the hero. Neon pair under evaluation: acid green vs amber.

## Evidence on Hand

- Certifications: CTA, CIS CMDB / Data Foundations, CIS CSM, CIS ITSM, CAD, CSA, Partner Sales GenAI+, Partner Sales ITSM, GenAI RampCamp 2025.
- Achievements: ServiceNow AI Hackathon 2026 winner (July 2026); speaker at World Forum Paris 2026 (December 2026), session "From idea to ROI: a Telecom Cockpit built in 6h with Bouygues Telecom".
- Events: Knowledge 2023-2026, World Forum Paris 2024-2026, Now Summit AI Paris 2025, AI Summit Paris 2026. Talks (field reports): Now Summit AI Paris 2025, World Forum Paris 2025, AI Summit Paris 2026, World Forum Paris 2026.
- Stats used today: 6+ years of ServiceNow, 6 certifications, 9 events, 2 companies.
- CVs: `public/assets/files/CV_Valentin_Virot_2027_FR.pdf`, `..._EN.pdf`.
- Absent, must not be fabricated: client testimonials, named client case studies, talk recordings, press coverage, metrics on delivered projects.

## Product Principles

1. **Seniority is shown, not claimed.** Proof (CTA, hackathon win, delivered architecture) beats adjectives.
2. **One screen, one answer.** Who, what level, how to reach: resolved above the fold on mobile.
3. **Platform-agnostic identity.** The brand must outlive ServiceNow branding and the current employer; it belongs to Valentin.
4. **Builder credibility.** Every surface should feel engineered, the way a technical architect's work would be.
5. **Bilingual by design**, not as an afterthought.
