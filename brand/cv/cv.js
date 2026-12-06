/* Printable CV: content in both languages, rendered into #sheet, plus the survey profile
   (one column per year, 2020 → 2031) drawn from the same milestones as the site's terrain. */
(function () {
  'use strict';

  const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'fr';
  document.documentElement.lang = lang;

  /* ---------- Survey profile: milestones that raise the ridge (see src/app/shared/data/career.ts) ---------- */
  const REACHED = [
    { t: 2020.62, code: 'CSA' },
    { t: 2023.17, code: 'CIS-ITSM' },
    { t: 2023.75, code: 'CAD' },
    { t: 2024.37, code: 'GENAI+', quiet: true },
    { t: 2024.45, code: 'CIS-CSM' },
    { t: 2025.37, code: 'RAMPCAMP', quiet: true },
    { t: 2025.45, code: 'CTA' },
    { t: 2026.42, code: 'CIS-DF' },
    { t: 2026.54, code: 'HACKATHON', summit: true },
  ];
  /** Talks: tagged on the profile, they leave the ridge as it is. */
  const TALKS = [
    { t: 2025.2, code: 'NS25' },
    { t: 2025.87, code: 'WF25' },
    { t: 2026.2, code: 'AIS26' },
    { t: 2026.92, code: 'WF26', summit: true },
  ];
  const T0 = 2020;
  const T1 = 2032;
  const NOW = 2026.93;

  const C = {
    fr: {
      title: 'Valentin Virot · CV',
      role: 'Architecte technique certifié ServiceNow (CTA), expert IA et full-stack',
      pitch:
        "Je conçois les plateformes ServiceNow de bout en bout, j'y fais atterrir l'IA, d'Otto aux meilleurs modèles du marché, et je code encore ce que je dessine.",
      proof: 'Lauréat du Hackathon IA ServiceNow 2026, speaker au World Forum Paris 2026.',
      open: 'Ouvert aux opportunités',
      phone: '06 95 20 54 72',
      base: 'France',
      profile: {
        caption: 'Relevé 2020 → 2026',
        sum: '9 jalons cumulés · sommet : Hackathon IA 2026',
        legendCert: 'certification',
        legendSummit: 'distinction',
        legendTalk: 'prise de parole',
        unsurveyed: 'terrain non relevé',
      },
      xp: 'Expérience',
      jobs: [
        {
          title: 'CTA · Responsable Lab Innovation · Direction technique',
          org: 'Magellan (Yunit)',
          date: 'sept. 2022 → auj.',
          steps: 'Consultant 09.2022 → Senior Consultant 01.2024 → Innovation Lab Manager 04.2024',
          points: [
            "Architecture et cadrage technique de projets d'implémentation ServiceNow : ITSM, SecOps, CSM, IA, Mobile.",
            "<b>Expert d'Otto et de toute l'IA de la plateforme ServiceNow</b> (Now Assist, AI Agents, Voice Agents, AI Search, Build Agent), <b>comme des principales solutions IA du marché</b> : pour chaque cas d'usage, le modèle et le harnais agentique les plus optimisés, jusqu'en production.",
            "Direction technique : revues d'architecture, standards de développement, encadrement d'équipes.",
            "Pilotage du lab innovation : veille, prototypage, démonstrateurs d'IA générative et agentique.",
            'Avant-vente et conseil : ateliers, webinars, accompagnement stratégique, talks en conférence.',
          ],
        },
        {
          title: 'Consultant ServiceNow',
          org: 'IN-IT',
          date: 'mars 2020 → août 2022',
          points: [
            "Tech lead sur des projets d'implémentation ServiceNow (Service Portal).",
            'Business apps : IAM ServiceNow ↔ Office 365, synchronisation inter-instances, staffing.',
            'Producteurs et consommateurs Apache Kafka sur mesure.',
            'Ateliers et webinars clients · certification CSA obtenue pendant le stage.',
          ],
        },
      ],
      stage: 'Distinctions et prises de parole',
      talks: [
        {
          kind: 'summit',
          date: '12.2026',
          title: 'Speaker au World Forum Paris 2026',
          desc: 'Session « From idea to ROI: a Telecom Cockpit built in 6h with Bouygues Telecom ».',
        },
        {
          kind: 'summit',
          date: '07.2026',
          title: 'Lauréat du Hackathon IA ServiceNow 2026, avec Bouygues Telecom',
          desc: "Une solution bâtie avec Build Agent et l'optimisation de processus par IA.",
        },
        {
          kind: 'view',
          date: '03.2026',
          title: 'AI Summit Paris 2026',
          desc: "Retour d'expérience : des agents vocaux IA pour optimiser un centre de services.",
        },
        {
          kind: 'view',
          date: '11.2025',
          title: 'World Forum Paris 2025',
          desc: "Retour d'expérience : moderniser ReleaseOps avec l'IA générative.",
        },
        {
          kind: 'view',
          date: '03.2025',
          title: 'Now Summit AI Paris 2025',
          desc: 'Les agents IA, le jour de leur mise en service chez les clients.',
        },
      ],
      also: 'Aussi : ServiceNow Knowledge 2023 → 2026 · World Forum Paris 2024 · Hackathon IA ServiceNow 2024 · vice-président du BDE DIIAGE et Microsoft Student Ambassador (2020–2022).',
      edu: 'Formation',
      school: [
        {
          date: '2022',
          title: 'Diplôme DIIAGE, développeur full-stack',
          desc: 'RNCP 7 · major de promotion trois ans de suite',
        },
        {
          date: '2019',
          title: 'BTS Systèmes numériques, option réseaux',
          desc: 'Lycée Gustave Eiffel, Dijon',
        },
        { date: '2017', title: 'Baccalauréat STI2D SIN', desc: 'Mention bien' },
      ],
      certs: 'Certifications ServiceNow',
      certNote: 'Tous les deltas validés depuis le CSA.',
      accreds: 'Accréditations',
      accredList: 'GenAI RampCamp 2025 · Partner Sales GenAI+ 2024 · Partner Sales ITSM',
      skills: 'Compétences',
      years: (n) => `${String(n).replace('.', ',')} ans`,
      ai: 'IA',
      aiChips: ['Otto', 'Now Assist', 'AI Agents', 'Voice Agents', 'AI Search', 'Build Agent'],
      aiLine: 'LLM du marché et locaux, harnais agentiques.',
      also2: 'Dév. et DevOps :',
      stack: 'Angular, Vue, C++ · SQL, NoSQL · Azure DevOps, AWS · Apache Kafka',
      langs: 'Langues',
      langList: [
        ['Français', 'natif'],
        ['Anglais', 'courant'],
      ],
      hobbies: 'Centres d’intérêt',
      hobbyList: 'Nouvelles technologies · Cybersécurité · Piano · Espace',
      foot: 'Relevé à jour : décembre 2026',
    },
    en: {
      title: 'Valentin Virot · CV',
      role: 'ServiceNow Certified Technical Architect (CTA), AI expert and full-stack',
      pitch:
        'I design ServiceNow platforms end to end, land AI inside them, from Otto to the best models on the market, and still write the code I draw.',
      proof: 'Winner of the ServiceNow AI Hackathon 2026, speaker at World Forum Paris 2026.',
      open: 'Open to opportunities',
      phone: '+33 6 95 20 54 72',
      base: 'France',
      profile: {
        caption: 'Surveyed 2020 → 2026',
        sum: '9 cumulative milestones · summit: AI Hackathon 2026',
        legendCert: 'certification',
        legendSummit: 'distinction',
        legendTalk: 'talk',
        unsurveyed: 'unsurveyed terrain',
      },
      xp: 'Experience',
      jobs: [
        {
          title: 'CTA · Innovation Lab Manager · Technical Direction',
          org: 'Magellan (Yunit)',
          date: 'Sep 2022 → present',
          steps: 'Consultant 09.2022 → Senior Consultant 01.2024 → Innovation Lab Manager 04.2024',
          points: [
            'Architecture and technical scoping of ServiceNow implementation projects: ITSM, SecOps, CSM, AI, Mobile.',
            '<b>Expert in Otto and all of the ServiceNow platform’s AI</b> (Now Assist, AI Agents, Voice Agents, AI Search, Build Agent), <b>and in the leading AI solutions on the market</b>: for each use case, the best-optimised model and agent harness, all the way to production.',
            'Technical direction: architecture reviews, development standards, team leadership.',
            'Innovation lab: tech watch, prototyping, generative and agentic AI demonstrators.',
            'Pre-sales and advisory: workshops, webinars, strategic guidance, conference talks.',
          ],
        },
        {
          title: 'ServiceNow Consultant',
          org: 'IN-IT',
          date: 'Mar 2020 → Aug 2022',
          points: [
            'Tech lead on ServiceNow implementation projects (Service Portal).',
            'Business apps: ServiceNow IAM ↔ Office 365, cross-instance sync, staffing.',
            'Custom Apache Kafka producers and consumers.',
            'Client workshops and webinars · CSA certification earned during the internship.',
          ],
        },
      ],
      stage: 'Awards and talks',
      talks: [
        {
          kind: 'summit',
          date: '12.2026',
          title: 'Speaker at World Forum Paris 2026',
          desc: 'Session “From idea to ROI: a Telecom Cockpit built in 6h with Bouygues Telecom”.',
        },
        {
          kind: 'summit',
          date: '07.2026',
          title: 'Winner, ServiceNow AI Hackathon 2026, with Bouygues Telecom',
          desc: 'A solution built with Build Agent and AI-driven process optimisation.',
        },
        {
          kind: 'view',
          date: '03.2026',
          title: 'AI Summit Paris 2026',
          desc: 'Field report: AI voice agents to optimise a service desk.',
        },
        {
          kind: 'view',
          date: '11.2025',
          title: 'World Forum Paris 2025',
          desc: 'Field report: modernising ReleaseOps with generative AI.',
        },
        {
          kind: 'view',
          date: '03.2025',
          title: 'Now Summit AI Paris 2025',
          desc: 'AI agents, on the day they went live for clients.',
        },
      ],
      also: 'Also: ServiceNow Knowledge 2023 → 2026 · World Forum Paris 2024 · ServiceNow AI Hackathon 2024 · vice-president of the DIIAGE student union and Microsoft Student Ambassador (2020–2022).',
      edu: 'Education',
      school: [
        {
          date: '2022',
          title: 'DIIAGE degree, full-stack developer',
          desc: 'RNCP 7 (master’s) · top of class three years running',
        },
        {
          date: '2019',
          title: 'BTS in digital systems, networks',
          desc: 'Lycée Gustave Eiffel, Dijon',
        },
        { date: '2017', title: 'Baccalauréat STI2D SIN', desc: 'With honours' },
      ],
      certs: 'ServiceNow certifications',
      certNote: 'Every release delta passed since the CSA.',
      accreds: 'Accreditations',
      accredList: 'GenAI RampCamp 2025 · Partner Sales GenAI+ 2024 · Partner Sales ITSM',
      skills: 'Skills',
      years: (n) => `${n} yrs`,
      ai: 'AI',
      aiChips: ['Otto', 'Now Assist', 'AI Agents', 'Voice Agents', 'AI Search', 'Build Agent'],
      aiLine: 'Market and local LLMs, agent harnesses.',
      also2: 'Dev and DevOps:',
      stack: 'Angular, Vue, C++ · SQL, NoSQL · Azure DevOps, AWS · Apache Kafka',
      langs: 'Languages',
      langList: [
        ['French', 'native'],
        ['English', 'fluent'],
      ],
      hobbies: 'Interests',
      hobbyList: 'New technologies · Cybersecurity · Piano · Space',
      foot: 'Survey up to date: December 2026',
    },
  }[lang];

  const CERTS = [
    ['CIS-DF', 'CMDB & Data Foundations', '06.2026'],
    ['CTA', 'Certified Technical Architect', '06.2025'],
    ['CIS-CSM', 'Customer Service Management', '06.2024'],
    ['CAD', 'Certified Application Developer', '10.2023'],
    ['CIS-ITSM', 'IT Service Management', '03.2023'],
    ['CSA', 'Certified System Administrator', '08.2020'],
  ];
  const LAYERS = [
    ['ServiceNow (CTA)', 6],
    ['Agile', 6],
    ['C# / .NET', 4.5],
    ['Microsoft Azure', 4],
    ['Docker / Kubernetes', 4],
  ];

  const sym = (id, cls = '') => `<svg class="sym ${cls}" aria-hidden="true"><use href="#s-${id}"/></svg>`;
  const mail = 'contact@valentinvirot.fr';

  document.title = C.title;
  document.getElementById('sheet').innerHTML = `
    <div class="ruler" aria-hidden="true"></div>

    <header class="head">
      <img class="mark" src="../assets/mark-ink.svg" alt="" />
      <div class="who">
        <h1 class="massif">Valentin Virot</h1>
        <p class="mare">${C.role}</p>
        <p class="lead">${C.pitch} <strong>${C.proof}</strong></p>
      </div>
      <div class="id">
        <img class="photo" src="portrait.jpg" alt="Valentin Virot" />
        <p class="open"><span class="dot"></span>${C.open}</p>
      </div>
    </header>

    <ul class="contacts">
      <li><a href="mailto:${mail}">${mail}</a></li>
      <li><a href="tel:+33695205472">${C.phone}</a></li>
      <li><a href="https://www.valentinvirot.fr/${lang === 'en' ? 'en/' : ''}">valentinvirot.fr</a></li>
      <li><a href="https://www.linkedin.com/in/valentinvirot">linkedin.com/in/valentinvirot</a></li>
      <li>${C.base}</li>
    </ul>

    <figure class="profile">
      <svg id="profile" aria-hidden="true"></svg>
      <figcaption>
        <span><b>${C.profile.caption}</b> · ${C.profile.sum}</span>
        <span class="legend">
          <span>${sym('geo')}${C.profile.legendCert}</span>
          <span>${sym('summit')}${C.profile.legendSummit}</span>
          <span>${sym('view')}${C.profile.legendTalk}</span>
          <span><i class="dash"></i>${C.profile.unsurveyed}</span>
        </span>
      </figcaption>
    </figure>

    <div class="body">
      <div class="main">
        <section>
          <h2 class="label">${C.xp}</h2>
          <ol class="trajectory">
            ${C.jobs
              .map(
                (j) => `
              <li class="job">
                ${sym('base', 'node')}
                <h3 class="place">${j.title}</h3>
                <p class="row"><span class="org">${j.org}</span><time class="spot">${j.date}</time></p>
                ${j.steps ? `<p class="steps">${j.steps}</p>` : ''}
                <ul class="points">${j.points.map((p) => `<li>${p}</li>`).join('')}</ul>
              </li>`,
              )
              .join('')}
          </ol>
        </section>

        <section>
          <h2 class="label">${C.stage}</h2>
          <ol class="events">
            ${C.talks
              .map(
                (e) => `
              <li class="${e.kind}">
                ${sym(e.kind)}
                <time class="spot">${e.date}</time>
                <div><b>${e.title}</b> — <span>${e.desc}</span></div>
              </li>`,
              )
              .join('')}
          </ol>
          <p class="note">${C.also}</p>
        </section>

        <section class="pair">
          <div>
            <h2 class="label">${C.langs}</h2>
            <p>${C.langList.map(([k, v]) => `${k} <span class="muted">${v}</span>`).join(' · ')}</p>
          </div>
          <div>
            <h2 class="label">${C.hobbies}</h2>
            <p>${C.hobbyList}</p>
          </div>
        </section>

      </div>

      <aside class="side">
        <section>
          <h2 class="label">${C.certs}</h2>
          <ol class="bench">
            ${CERTS.map(
              ([code, title, date]) => `
              <li>${sym('geo')}<span class="code">${code}</span><time class="spot">${date}</time><span class="t">${title}</span></li>`,
            ).join('')}
          </ol>
          <p class="note">${C.certNote}</p>
          <h3 class="sub">${C.accreds}</h3>
          <p class="small">${C.accredList}</p>
        </section>

        <section>
          <h2 class="label">${C.edu}</h2>
          <ol class="school">
            ${C.school
              .map(
                (s) => `
              <li><b>${s.title}</b><p class="row"><span>${s.desc ?? ''}</span><time class="spot">${s.date}</time></p></li>`,
              )
              .join('')}
          </ol>
        </section>

        <section>
          <h2 class="label">${C.skills}</h2>
          <ul class="kv layers">${LAYERS.map(([k, n]) => `<li><span>${k}</span><span class="spot">${C.years(n)}</span></li>`).join('')}</ul>
          <h3 class="sub">${C.ai}</h3>
          <p class="chips">${C.aiChips.map((c) => `<span class="chip">${c}</span>`).join('')}</p>
          <p class="small">${C.aiLine}</p>
          <p class="small stack"><b>${C.also2}</b> ${C.stack}</p>
        </section>

      </aside>
    </div>

    <footer class="foot">
      <span class="spot">valentinvirot.fr · LeadOn</span>
      <span class="spot">${C.foot}</span>
    </footer>
  `;

  /* ---------- Survey profile: drawn once the fonts are in, since tags are sized on their text ---------- */
  document.fonts.ready.then(() => {
    const svg = document.getElementById('profile');
    const W = svg.getBoundingClientRect().width;
    const H = svg.getBoundingClientRect().height;
    const PAD_TOP = 38; // room for the tags above the summit
    const BASE = H - 13; // year labels below
    const x = (t) => ((t - T0) / (T1 - T0)) * W;
    const smooth = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
    const max = REACHED.length;
    /** Ridge height at t, 0..1: each milestone raises it once, with a gentle relief on top. */
    const ridge = (t) => {
      const tt = Math.min(t, NOW);
      let h = REACHED.reduce((s, m) => s + smooth((tt - m.t + 0.25) / 0.5), 0) / max;
      h = 0.06 + h * 0.94;
      return h + 0.025 * Math.sin(tt * 7.1) * Math.sin(tt * 2.3);
    };
    const y = (h, k = 1) => BASE - h * k * (BASE - PAD_TOP);
    const NS = 'http://www.w3.org/2000/svg';
    const el = (name, attrs, parent = svg) => {
      const e = document.createElementNS(NS, name);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      parent.appendChild(e);
      return e;
    };
    const line = (k) => {
      const pts = [];
      for (let t = T0; t <= NOW + 1e-6; t += 0.02) pts.push(`${x(t).toFixed(1)},${y(ridge(t), k).toFixed(1)}`);
      return pts.join(' ');
    };

    // Carroyage: one column per year; the years ahead are unsurveyed.
    for (let year = T0; year <= T1; year++) {
      el('line', { x1: x(year), x2: x(year), y1: PAD_TOP - 6, y2: BASE, class: year > NOW ? 'grid future' : 'grid' });
      if (year < T1) {
        const label = el('text', { x: x(year) + 2, y: H - 3, class: 'year' });
        label.textContent = year;
      }
    }
    // Contours under the ridge (hairlines), then the ridge itself, the index line.
    for (const k of [0.25, 0.5, 0.75]) el('polyline', { points: line(k), class: 'contour' });
    el('polyline', { points: `${x(T0)},${BASE} ${line(1)} ${x(NOW)},${BASE}`, class: 'land' });
    el('polyline', { points: line(1), class: 'ridge' });
    el('line', { x1: x(T0), x2: x(NOW), y1: BASE, y2: BASE, class: 'edge' });
    el('line', { x1: x(NOW), x2: x(T1), y1: BASE, y2: BASE, class: 'edge future' });
    // The next step, planned for 2027: an outlined point on the unsurveyed side.
    el('path', {
      d: `M${x(2027.5)} ${y(ridge(NOW)) - 7}l5 9h-10z`,
      class: 'planned',
    });

    // Tags, as on the site's terrain: certifications and distinctions stand above the ridge, talks
    // hang below it. A tag is centred on its stem or flagged to one side, on the shortest stem that
    // crosses no other tag or stem. Certifications and distinctions must all fit: a small search
    // tries the combinations; the talks then take the room that is left.
    const TAG_H = 10;
    const RUNGS_UP = [8, 20, 32];
    const RUNGS_DOWN = [8, 18];
    const items = [
      ...REACHED.filter((m) => !m.quiet).map((m) => ({ ...m, kind: m.summit ? 'summit' : 'geo' })),
      ...TALKS.map((m) => ({ ...m, kind: m.summit ? 'summit' : 'view' })),
    ]
      .sort((p, q) => p.t - q.t)
      .map((m) => {
        const fx = x(m.t);
        const fy = y(ridge(m.t));
        const hang = m.kind === 'view';
        const g = el('g', {});
        const label = el('text', { class: `tag-text ${m.kind}` }, g);
        label.textContent = m.code;
        const w = label.getComputedTextLength() + 7;
        const flag = w / 2 - 4;
        const options = [];
        for (const stem of hang ? RUNGS_DOWN : RUNGS_UP) {
          for (const shift of [0, -flag, flag]) {
            const top = hang ? fy + stem : fy - stem - TAG_H;
            const box = { l: fx + shift - w / 2, r: fx + shift + w / 2, t: top, b: top + TAG_H };
            const line = { l: fx, r: fx, t: hang ? fy + 2 : box.b, b: hang ? box.t : fy - 2 };
            if (box.t < 0 || (hang && box.b > BASE - 1)) continue;
            options.push({ box, line });
          }
        }
        return { ...m, fx, fy, w, g, label, options };
      });

    const hits = (p, q) => p.l < q.r + 2 && p.r > q.l - 2 && p.t < q.b + 2 && p.b > q.t - 2;
    const chosen = new Map();
    const fits = (o) =>
      [...chosen.values()].every(
        (c) => !hits(o.box, c.box) && !hits(o.line, c.box) && !hits(o.box, c.line),
      );
    const required = items.filter((m) => m.kind !== 'view');
    let budget = 50000;
    const solve = (i) => {
      if (i === required.length) return true;
      for (const o of required[i].options) {
        if (--budget < 0) return false;
        if (!fits(o)) continue;
        chosen.set(required[i], o);
        if (solve(i + 1)) return true;
        chosen.delete(required[i]);
      }
      return false;
    };
    if (!solve(0)) {
      // No full solution: place them one by one, as many as fit.
      chosen.clear();
      for (const m of required) {
        const o = m.options.find(fits);
        if (o) chosen.set(m, o);
      }
    }
    for (const m of items.filter((m) => m.kind === 'view')) {
      const o = m.options.find(fits);
      if (o) chosen.set(m, o);
    }

    for (const m of items) {
      const o = chosen.get(m);
      if (o) {
        const { box, line } = o;
        el('line', { x1: m.fx, x2: m.fx, y1: line.t, y2: line.b, class: `stem ${m.kind}` }, m.g);
        const frame = el('rect', { x: box.l, y: box.t, width: m.w, height: TAG_H, class: `tag ${m.kind}` }, m.g);
        m.g.insertBefore(frame, m.label);
        m.label.setAttribute('x', (box.l + box.r) / 2);
        m.label.setAttribute('y', box.t + 7);
      } else {
        m.g.remove(); // no room: the milestone keeps its foot only
      }
      el('rect', {
        x: m.fx - 2,
        y: m.fy - 2,
        width: 4,
        height: 4,
        transform: `rotate(45 ${m.fx} ${m.fy})`,
        class: `foot ${m.kind}`,
      });
    }

    document.body.dataset.ready = '';
  });
})();
