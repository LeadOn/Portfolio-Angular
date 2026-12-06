/* Brand book "Relevé lunaire" (lunar survey) — behaviours. */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const css = n => getComputedStyle(root).getPropertyValue(n).trim();
  const lang = () => root.dataset.lang || 'fr';

  /* ---------- Palette read from the live tokens ---------- */
  function palette() {
    return {
      ground: '#14171D', shade: '#3A424D', night: '#050608', skirt: '#07080A',
      neon: css('--neon'), neon2: css('--neon-2'),
      dim: '#4A525C', faint: '#7C8590', label: '#9AA1A9'
    };
  }

  /* ---------- Career data ---------- */
  const T0 = 2020, T1 = 2032, NOW = 2026.93;
  const BM = [
    { t: 2020.62, ym: '2020-08', code: 'CSA', fr: 'Certified System Administrator', en: 'Certified System Administrator', pin: true },
    { t: 2023.17, ym: '2023-03', code: 'CIS-ITSM', fr: 'Implementation Specialist ITSM', en: 'Implementation Specialist ITSM', pin: true },
    { t: 2023.75, ym: '2023-10', code: 'CAD', fr: 'Certified Application Developer', en: 'Certified Application Developer', pin: true },
    { t: 2024.37, ym: '2024-05', code: 'GENAI+', fr: 'Accréditation Partner Sales GenAI+', en: 'Partner Sales GenAI+ accreditation' },
    { t: 2024.45, ym: '2024-06', code: 'CIS-CSM', fr: 'Implementation Specialist CSM', en: 'Implementation Specialist CSM', pin: true },
    { t: 2025.37, ym: '2025-05', code: 'RAMPCAMP', fr: 'Accréditation GenAI RampCamp', en: 'GenAI RampCamp accreditation' },
    { t: 2025.45, ym: '2025-06', code: 'CTA', fr: 'Certified Technical Architect', en: 'Certified Technical Architect', pin: true },
    { t: 2025.47, ym: '2025-06', code: 'CIS-DF', fr: 'Implementation Specialist CMDB / Data Foundations', en: 'Implementation Specialist CMDB / Data Foundations' },
    { t: 2026.54, ym: '2026-07', code: 'HACKATHON', fr: 'Lauréat du Hackathon IA ServiceNow, avec Bouygues Telecom', en: 'Winner, ServiceNow AI Hackathon, with Bouygues Telecom', pin: true, summit: true }
  ];
  BM.forEach((b, i) => { b.alt = i + 1; });
  const PLANNED = { t: 2027.5, ym: '2027', code: '2027', fr: 'Prochaine étape : terrain non relevé', en: 'Next step: unsurveyed terrain', planned: true, pin: true, alt: null };
  const ALL = BM.concat([PLANNED]);
  const RIDGE = [[T0, 0], [2020.2, 0]].concat(BM.map(b => [b.t, b.alt]), [[NOW, 9]]);
  // craters sit on the quiet plains (2020-2023) and in front of the ridge
  const CRATERS = [
    { t: 2020.95, z: 0.7, r: 0.45, d: 0.24 }, { t: 2021.55, z: 0.28, r: 0.4, d: 0.2 },
    { t: 2021.95, z: 0.8, r: 0.55, d: 0.28 }, { t: 2022.55, z: 0.58, r: 0.36, d: 0.2 },
    { t: 2022.7, z: 0.12, r: 0.38, d: 0.22 }, { t: 2023.45, z: 0.88, r: 0.38, d: 0.2 },
    { t: 2024.55, z: 0.86, r: 0.42, d: 0.22 }, { t: 2025.7, z: 0.9, r: 0.35, d: 0.2 }
  ];
  const RZ = 0.42; // the ridge line runs at this depth

  /* ---------- Hero terrain ---------- */
  const terrain = $('#terrain'), canvas = $('#terrain-canvas'), pinsBox = $('#pins'), hud = $('#hud'), unsv = $('#unsurveyed');
  let geo = null, progress = reduce ? 1 : 0, sel = -1;
  const pinEls = [];

  function heroOpts(p) {
    const narrow = terrain.clientWidth < 860;
    return {
      t0: T0, t1: T1, now: NOW, ridge: RIDGE, altMax: 9, craters: CRATERS, seed: 2027,
      perYear: narrow ? 5 : 8, depth: narrow ? 16 : 24, ridgeZ: RZ,
      pad: narrow ? { l: 12, r: 12, t: 96, b: 34 } : { l: 40, r: 40, t: 118, b: 40 },
      alignX: narrow ? 0.5 : 0.62, labelEvery: narrow ? 2 : 1, colors: palette(), progress: p
    };
  }

  function buildPins() {
    ALL.filter(b => b.pin).forEach(b => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pin' + (b.summit ? ' pin--summit' : '') + (b.planned ? ' pin--planned' : '');
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<span class="pin__tag"></span><span class="pin__stem"></span><span class="pin__foot"></span>';
      btn.firstChild.textContent = b.code;
      btn.addEventListener('mouseenter', () => select(ALL.indexOf(b)));
      btn.addEventListener('focus', () => select(ALL.indexOf(b)));
      btn.addEventListener('click', () => select(ALL.indexOf(b)));
      btn.addEventListener('keydown', e => {
        const list = pinEls.map(p => p.b);
        const i = list.indexOf(b);
        let j = -1;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') j = Math.min(list.length - 1, i + 1);
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') j = Math.max(0, i - 1);
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = list.length - 1;
        if (j >= 0) { pinEls[j].el.focus(); e.preventDefault(); }
      });
      pinsBox.appendChild(btn);
      pinEls.push({ b, el: btn });
    });
    labelPins();
  }
  function labelPins() {
    pinEls.forEach(({ b, el }) => el.setAttribute('aria-label', b.ym + ', ' + b.code + ' : ' + (lang() === 'fr' ? b.fr : b.en)));
  }

  // stems alternate so neighbouring tags never collide
  const STEMS = { CSA: 44, 'CIS-ITSM': 34, CAD: 88, 'CIS-CSM': 42, CTA: 124, HACKATHON: 70, '2027': 40 };

  function placePins() {
    if (!geo) return;
    const narrow = terrain.clientWidth < 860;
    pinEls.forEach(({ b, el }) => {
      const h = b.planned ? 0 : geo.height(b.t, RZ);
      const [x, y] = geo.project(b.t, RZ, h);
      el.style.left = x + 'px'; el.style.top = y + 'px';
      el.classList.toggle('pin--dot', narrow && ['CIS-ITSM', 'CAD', 'CIS-CSM'].includes(b.code));
      el.style.setProperty('--stem', Math.round(STEMS[b.code] * (narrow ? 0.7 : 1)) + 'px');
      const reached = progress >= (b.t - T0) / (T1 - T0) - 0.002;
      el.style.opacity = reached ? '1' : '0';
      el.style.transition = reduce ? 'none' : 'opacity 200ms cubic-bezier(0.16,1,0.3,1)';
      el.tabIndex = reached ? 0 : -1;
    });
    if (unsv) {
      const [ux, uy] = geo.project(2029.6, 0.55, 0);
      unsv.style.left = ux + 'px'; unsv.style.top = (uy + 10) + 'px';
      unsv.style.opacity = progress > 0.75 ? '1' : '0';
    }
  }

  function drawHero() {
    if (!canvas) return;
    geo = Relief.isoTerrain(canvas, heroOpts(progress));
    placePins();
  }

  function hudDefault() {
    if (!hud) return;
    hud.innerHTML = lang() === 'fr'
      ? '<b>Relevé 2020 → 2026</b><br>9 jalons cumulés · sommet : Hackathon IA 2026<br><span class="hint">Survolez ou tabulez les repères, ← → pour parcourir</span>'
      : '<b>Surveyed 2020 → 2026</b><br>9 cumulative milestones · summit: AI Hackathon 2026<br><span class="hint">Hover or tab through the markers, ← → to step</span>';
  }
  function select(i) {
    sel = i;
    const b = ALL[i];
    pinEls.forEach(p => p.el.setAttribute('aria-pressed', String(p.b === b)));
    const fr = lang() === 'fr';
    const alt = b.planned ? (fr ? 'non relevé' : 'unsurveyed') : 'alt. ' + b.alt + ' ' + (fr ? (b.alt > 1 ? 'jalons' : 'jalon') : (b.alt > 1 ? 'milestones' : 'milestone'));
    hud.innerHTML = '<b>' + b.ym + ' · ' + b.code + '</b><br>' + (fr ? b.fr : b.en) + '<br><span class="spot">' + alt + ' · t ' + b.t.toFixed(2) + '</span>';
  }

  if (canvas) {
    buildPins();
    hudDefault();
    terrain.parentElement.addEventListener('mouseleave', () => { if (!pinsBox.contains(document.activeElement)) { sel = -1; pinEls.forEach(p => p.el.setAttribute('aria-pressed', 'false')); hudDefault(); } });
    // pointer over the mesh reads the nearest milestone, pins included or not
    terrain.parentElement.addEventListener('pointermove', e => {
      if (!geo || e.target.closest('.pin, .hud, .cartouche, a, button')) return;
      const r0 = terrain.getBoundingClientRect(); if (e.clientY < r0.top + 40) return;
      const r = terrain.getBoundingClientRect();
      const x = e.clientX - r.left;
      let best = -1, bd = 40;
      ALL.forEach((b, i) => { const px = geo.project(b.t, RZ, b.planned ? 0 : geo.height(b.t, RZ))[0]; const d = Math.abs(px - x); if (d < bd) { bd = d; best = i; } });
      if (best >= 0 && best !== sel && progress >= 1) select(best);
    });
    const scan = () => {
      if (reduce) { progress = 1; drawHero(); return; }
      const start = performance.now(), dur = 1800;
      const ease = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
      const step = now => {
        const u = Math.max(0, Math.min(1, (now - start) / dur));
        progress = ease(u);
        if (u >= 1) progress = 1;
        drawHero();
        if (u < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(scan);
  }

  /* ---------- Secondary terrains: motion demo + LinkedIn banner ---------- */
  function smallTerrain(cv, p, extra) {
    if (!cv) return null;
    return Relief.isoTerrain(cv, Object.assign({
      t0: T0, t1: T1, now: NOW, ridge: RIDGE, altMax: 9, craters: CRATERS, seed: 2027,
      perYear: cv.clientWidth < 600 ? 4 : 6, labelEvery: cv.clientWidth < 600 ? 3 : 1, depth: 16, ridgeZ: RZ, pad: { l: 20, r: 20, t: 30, b: 30 }, colors: palette(), progress: p
    }, extra || {}));
  }
  const motionCv = $('#motion-canvas'), bannerCv = $('#banner-canvas');
  const bannerOpts = { pad: { l: 10, r: 10, t: 14, b: 4 }, alignX: 0.25, labelYears: false, perYear: 7, depth: 14 };
  let motionP = 1;
  function drawSecondary() {
    smallTerrain(motionCv, motionP);
    smallTerrain(bannerCv, 1, bannerOpts);
  }
  $('#replay') && $('#replay').addEventListener('click', () => {
    if (reduce) { motionP = 1; drawSecondary(); return; }
    const start = performance.now();
    const step = now => {
      const u = Math.max(0, Math.min(1, (now - start) / 1800));
      motionP = u >= 1 ? 1 : 1 - Math.pow(2, -10 * u);
      smallTerrain(motionCv, motionP);
      if (u < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  /* ---------- Contour fields (slide, badge): colours come from CSS classes ---------- */
  function relief(svg, opts) {
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const W = Math.max(200, Math.round(box.width)), H = Math.max(120, Math.round(box.height));
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    const cols = opts.res || 120;
    const rows = Math.max(24, Math.round(cols * H / W));
    const field = Relief.terrain(cols, rows, opts);
    Relief.draw(svg, { field, w: cols, h: rows, width: W, height: H, count: opts.count || 22, every: 5, minLen: 5 });
  }
  const fields = [
    ['#slide-relief', { seed: 88, scale: 1.8, count: 20, res: 90, hills: [{ x: 0.5, y: 0.5, r: 0.2, h: 1.1 }, { x: 0.2, y: 0.8, r: 0.16, h: -0.7 }] }],
    ['#badge-relief', { seed: 5, scale: 1.6, count: 16, res: 70, hills: [{ x: 0.7, y: 0.6, r: 0.25, h: 0.9 }] }]
  ];
  const drawFields = () => fields.forEach(([s, o]) => relief($(s), o));

  /* ---------- Contrast pairs, resolved from the live tokens ---------- */
  const resolve = v => (v.startsWith('var(') ? css(v.slice(4, -1)) : v);
  function lum(hex) {
    const n = parseInt(hex.replace('#', ''), 16);
    return [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); })
      .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  }
  function pairs() {
    $$('.pair').forEach(p => {
      if (!p.dataset.label) p.dataset.label = p.textContent;
      const fg = resolve(p.dataset.fg), bg = resolve(p.dataset.bg);
      const a = lum(fg), b = lum(bg);
      const r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const grade = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA grand' : 'décor';
      p.textContent = '';
      const s = document.createElement('span'); s.textContent = p.dataset.label;
      const i = document.createElement('i'); i.textContent = r.toFixed(1) + ' · ' + grade;
      i.style.background = bg; i.style.color = fg; i.style.borderColor = bg === '#0B0D10' ? '#2A3038' : bg;
      p.append(s, i);
    });
    $$('[data-neon-hex]').forEach(e => { e.textContent = e.dataset.neonHex + ' · ' + css(e.dataset.neonHex).toUpperCase(); });
  }

  /* ---------- Toggles ---------- */
  function setNeon(n) {
    root.dataset.neon = n;
    $$('.seg [data-set-neon]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.setNeon === n)));
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = '#0B0D10';
    drawHero(); drawSecondary(); pairs();
  }
  $$('[data-set-neon]').forEach(b => b.addEventListener('click', () => setNeon(b.dataset.setNeon)));
  $$('[data-set-lang]').forEach(b => b.addEventListener('click', () => {
    root.dataset.lang = b.dataset.setLang;
    root.lang = b.dataset.setLang;
    $$('[data-set-lang]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    labelPins();
    if (sel >= 0) select(sel); else hudDefault();
  }));
  $$('.seg [data-set-neon]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.setNeon === (root.dataset.neon || 'acid'))));

  /* ---------- GitHub projects ---------- */
  const projects = $('#projects');
  if (projects) {
    const render = (repos) => {
      projects.innerHTML = '';
      if (!repos.length) { projects.innerHTML = '<span class="project is-empty">Aucun dépôt public pour l\'instant.</span>'; return; }
      repos.forEach(r => {
        const a = document.createElement('a');
        a.className = 'project'; a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        const n = document.createElement('span'); n.className = 'n';
        n.innerHTML = '<svg aria-hidden="true"><use href="#s-signal"/></svg>';
        n.append(document.createTextNode(r.name));
        const dsc = document.createElement('span'); dsc.className = 'd'; dsc.textContent = r.description || 'Sans description.';
        const lt = document.createElement('span'); lt.className = 'lang-tag'; lt.textContent = r.language || '—';
        a.append(n, dsc, lt);
        projects.appendChild(a);
      });
    };
    fetch('https://api.github.com/users/LeadOn/repos?sort=pushed&per_page=30')
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(list => render(list.filter(r => !r.fork).slice(0, 4)))
      .catch(() => { projects.innerHTML = '<span class="project is-empty">Les dépôts GitHub n\'ont pas pu être chargés. Réessayez plus tard, ou ouvrez github.com/LeadOn.</span>'; });
  }

  /* ---------- Fixed legend + nav state ---------- */
  const lf = $('#legend-fixed'), moon = $('.moon');
  if (lf && moon && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      const on = !e.isIntersecting;
      lf.classList.toggle('is-on', on);
      lf.setAttribute('aria-hidden', String(!on));
      lf.querySelectorAll('a').forEach(a => a.tabIndex = on ? 0 : -1);
    }, { threshold: 0.02 }).observe(moon);
  }
  const links = $$('.ruler nav a');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => io.observe(s));

  /* ---------- Copy theme ---------- */
  $('#copy-theme') && $('#copy-theme').addEventListener('click', async e => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText($('#theme-code').innerText);
      btn.lastChild.textContent = 'Copié';
    } catch (_) { btn.lastChild.textContent = 'Copie impossible'; }
    setTimeout(() => { btn.lastChild.textContent = 'Copier'; }, 1800);
  });

  /* ---------- First paint + resize ---------- */
  drawSecondary(); drawFields(); pairs();
  let rT, lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => {
      drawHero(); drawSecondary();
      if (Math.abs(window.innerWidth - lastW) > 40) { drawFields(); lastW = window.innerWidth; }
    }, 150);
  });
})();
