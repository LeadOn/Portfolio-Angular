/* "Relevé lunaire" (lunar survey) — contour engine.
   Terrain (seeded gradient noise) and image luminance → isolines → SVG paths.
   No dependencies. Exposes window.Relief. */
(function () {
  'use strict';

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeNoise(seed) {
    const rnd = mulberry32(seed);
    const perm = new Uint8Array(512);
    const p = Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    const grads = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
    const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
    const lerp = (a, b, t) => a + (b - a) * t;
    function dot(h, x, y) { const g = grads[h & 7]; return g[0] * x + g[1] * y; }
    return function (x, y) {
      const X = Math.floor(x) & 255, Y = Math.floor(y) & 255;
      const xf = x - Math.floor(x), yf = y - Math.floor(y);
      const u = fade(xf), v = fade(yf);
      const aa = perm[perm[X] + Y], ab = perm[perm[X] + Y + 1];
      const ba = perm[perm[X + 1] + Y], bb = perm[perm[X + 1] + Y + 1];
      return lerp(lerp(dot(aa, xf, yf), dot(ba, xf - 1, yf), u),
                  lerp(dot(ab, xf, yf - 1), dot(bb, xf - 1, yf - 1), u), v);
    };
  }

  /* Terrain field: fbm noise + optional hills [{x,y,r,h}] in 0..1 space */
  function terrain(w, h, opts) {
    const o = Object.assign({ seed: 7, scale: 2.4, octaves: 4, hills: [], tilt: 0 }, opts || {});
    const noise = makeNoise(o.seed);
    const f = new Float32Array(w * h);
    for (let j = 0; j < h; j++) {
      for (let i = 0; i < w; i++) {
        const nx = i / w, ny = j / h;
        let amp = 1, freq = o.scale, v = 0;
        for (let k = 0; k < o.octaves; k++) { v += amp * noise(nx * freq * (w / h), ny * freq); amp *= 0.5; freq *= 2.03; }
        for (const hl of o.hills) {
          const dx = (nx - hl.x) * (w / h), dy = ny - hl.y;
          v += hl.h * Math.exp(-(dx * dx + dy * dy) / (2 * hl.r * hl.r));
        }
        v += o.tilt * nx;
        f[j * w + i] = v;
      }
    }
    return f;
  }

  /* Marching squares → joined polylines per level */
  function isolines(field, w, h, level) {
    const segs = [];
    const pts = new Map();
    const at = (i, j) => field[j * w + i];
    function edgePoint(key, x, y) { if (!pts.has(key)) pts.set(key, [x, y]); return key; }
    for (let j = 0; j < h - 1; j++) {
      for (let i = 0; i < w - 1; i++) {
        const tl = at(i, j), tr = at(i + 1, j), br = at(i + 1, j + 1), bl = at(i, j + 1);
        const c = (tl >= level) << 3 | (tr >= level) << 2 | (br >= level) << 1 | (bl >= level);
        if (c === 0 || c === 15) continue;
        const T = () => edgePoint('h' + i + ',' + j, i + (level - tl) / (tr - tl), j);
        const B = () => edgePoint('h' + i + ',' + (j + 1), i + (level - bl) / (br - bl), j + 1);
        const L = () => edgePoint('v' + i + ',' + j, i, j + (level - tl) / (bl - tl));
        const R = () => edgePoint('v' + (i + 1) + ',' + j, i + 1, j + (level - tr) / (br - tr));
        switch (c) {
          case 1: case 14: segs.push([L(), B()]); break;
          case 2: case 13: segs.push([B(), R()]); break;
          case 3: case 12: segs.push([L(), R()]); break;
          case 4: case 11: segs.push([T(), R()]); break;
          case 6: case 9: segs.push([T(), B()]); break;
          case 7: case 8: segs.push([L(), T()]); break;
          case 5: segs.push([L(), T()]); segs.push([B(), R()]); break;
          case 10: segs.push([T(), R()]); segs.push([L(), B()]); break;
        }
      }
    }
    const byKey = new Map();
    segs.forEach((s, idx) => { for (const k of s) { if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(idx); } });
    const used = new Uint8Array(segs.length);
    const lines = [];
    function walk(startKey, fromSeg) {
      const out = [];
      let key = startKey, seg = fromSeg;
      for (;;) {
        const nexts = (byKey.get(key) || []).filter(s => !used[s] && s !== seg);
        if (!nexts.length) break;
        const n = nexts[0]; used[n] = 1;
        const other = segs[n][0] === key ? segs[n][1] : segs[n][0];
        out.push(other); key = other; seg = n;
      }
      return out;
    }
    for (let s = 0; s < segs.length; s++) {
      if (used[s]) continue;
      used[s] = 1;
      const [a, b] = segs[s];
      const fwd = walk(b, s);
      const back = walk(a, s);
      const keys = back.reverse().concat([a, b], fwd);
      lines.push({ closed: keys[0] === keys[keys.length - 1], pts: keys.map(k => pts.get(k)) });
    }
    return lines;
  }

  /* Catmull-Rom → cubic Bézier path, scaled */
  function toPath(line, sx, sy, minLen) {
    let p = line.pts;
    if (p.length < (minLen || 4)) return '';
    // light decimation for smoother curves
    if (p.length > 8) p = p.filter((_, i) => i % 2 === 0 || i === p.length - 1);
    const n = p.length;
    const P = i => {
      if (line.closed) return p[(i + n - 1) % (n - 1)];
      return p[Math.max(0, Math.min(n - 1, i))];
    };
    let d = 'M' + (p[0][0] * sx).toFixed(1) + ' ' + (p[0][1] * sy).toFixed(1);
    for (let i = 0; i < n - 1; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += 'C' + (c1x * sx).toFixed(1) + ' ' + (c1y * sy).toFixed(1) + ' ' + (c2x * sx).toFixed(1) + ' ' + (c2y * sy).toFixed(1) + ' ' + (p2[0] * sx).toFixed(1) + ' ' + (p2[1] * sy).toFixed(1);
    }
    return d;
  }

  function range(field) {
    let min = Infinity, max = -Infinity;
    for (const v of field) { if (v < min) min = v; if (v > max) max = v; }
    return [min, max];
  }

  const NS = 'http://www.w3.org/2000/svg';

  /* Render contours into an <svg> (viewBox width x height).
     opts: { field, w, h, count, every (index contour period), minLen, classes } */
  function draw(svg, opts) {
    const W = opts.width, H = opts.height;
    const [min, max] = opts.domain || range(opts.field);
    const count = opts.count || 18;
    const every = opts.every || 5;
    const sx = W / (opts.w - 1), sy = H / (opts.h - 1);
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'contours');
    for (let k = 1; k <= count; k++) {
      const level = min + (max - min) * (k / (count + 1));
      const isIndex = k % every === 0;
      const lines = isolines(opts.field, opts.w, opts.h, level);
      for (const ln of lines) {
        const d = toPath(ln, sx, sy, opts.minLen);
        if (!d) continue;
        const path = document.createElementNS(NS, 'path');
        path.setAttribute('d', d);
        path.setAttribute('pathLength', '1');
        path.setAttribute('class', isIndex ? 'c-index' : 'c-line');
        path.style.setProperty('--k', (k / count).toFixed(3));
        g.appendChild(path);
      }
    }
    svg.appendChild(g);
    return g;
  }

  /* Luminance field from an image, blurred */
  function imageField(img, size, blur) {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.filter = 'blur(' + (blur || 2) + 'px)';
    ctx.drawImage(img, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;
    const f = new Float32Array(size * size);
    for (let i = 0; i < size * size; i++) {
      const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
      f[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    }
    return f;
  }


  /* ---------- Isometric (axonometric) lunar terrain on canvas ----------
     opts: { t0, t1, now, ridge:[[t,alt]...], altMax, craters:[{t,z,r,d}], seed,
             colors:{ground, neon, neon2, dim, faint, label}, progress (0..1),
             labelYears:true }
     Returns { project(t, z, alt) → [x,y] in CSS px, height(t,z) } */
  /* The geometry (heights, projection, contours, light, shading) depends only on the canvas size
     and the options, never on progress: it is computed once and reused by every frame of the scan
     and by every redraw at the same size. Only the painting is redone. */
  const isoCache = new WeakMap();
  const withoutProgress = (k, v) => (k === 'progress' ? undefined : v);

  function isoGeometry(W, H, o) {
    const years = o.t1 - o.t0;
    const perYear = o.perYear || 8;
    const nx = years * perYear + 1, nz = o.depth || 26;
    const noise = makeNoise(o.seed || 9);
    // ridge altitude, monotone-ish linear smoothing
    function ridgeAt(t) {
      const R = o.ridge;
      if (t <= R[0][0]) return R[0][1];
      for (let i = 0; i < R.length - 1; i++) {
        if (t <= R[i + 1][0]) { const u = (t - R[i][0]) / (R[i + 1][0] - R[i][0]); const s = u * u * (3 - 2 * u); return R[i][1] + (R[i + 1][1] - R[i][1]) * s; }
      }
      return R[R.length - 1][1];
    }
    const zc = o.ridgeZ || 0.42;
    function height(t, zf) {
      if (t > o.now + 0.05) {
        const fade = Math.max(0, 1 - (t - o.now) / 0.6);
        return fade * fade * baseH(o.now, zf);
      }
      return baseH(t, zf);
    }
    function baseH(t, zf) {
      const ridge = ridgeAt(t) / o.altMax;
      const across = Math.exp(-Math.pow((zf - zc) / 0.2, 2));
      let h = ridge * (0.25 + 0.75 * across) * 1.0;
      h += 0.06 * noise(t * 1.3, zf * 4.2) + 0.008 * noise(t * 4.1, zf * 11);
      for (const c of o.craters) {
        const dx = (t - c.t) / 1.0, dz = (zf - c.z) * 3.2;
        const rho = Math.sqrt(dx * dx + dz * dz);
        if (rho < c.r * 1.8) {
          if (rho < c.r) h -= c.d * (1 - Math.pow(rho / c.r, 2));
          h += c.d * 0.55 * Math.exp(-Math.pow((rho - c.r) / (0.28 * c.r), 2));
        }
      }
      return Math.max(-0.12, h);
    }
    // projection at unit scale: x along time, z depth (0 far → 1 near), y up
    const A = (o.angleA == null ? 9 : o.angleA) * Math.PI / 180, B = (o.angleB == null ? 32 : o.angleB) * Math.PI / 180;
    const LX = 12, LZ = o.lz || 3.2, LY = o.ly || 2.4;
    function raw(t, zf, h) {
      const x = (t - o.t0) / years * LX, z = zf * LZ, y = h * LY;
      return [x * Math.cos(A) - z * Math.cos(B), x * Math.sin(A) + z * Math.sin(B) - y];
    }
    // grid of heights
    const T = i => o.t0 + i / (nx - 1) * years;
    const Z = k => k / (nz - 1);
    const Hh = [];
    for (let k = 0; k < nz; k++) { Hh.push([]); for (let i = 0; i < nx; i++) Hh[k].push(height(T(i), Z(k))); }
    // fit on the real surface (plus the block base), not on a worst-case box
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const acc = p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); };
    for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) acc(raw(T(i), Z(k), Hh[k][i]));
    for (const t of [o.t0, o.t1]) acc(raw(t, 1, -0.15));
    const pad = o.pad || { l: 24, r: 24, t: 70, b: 40 };
    const s = Math.min((W - pad.l - pad.r) / (maxX - minX), (H - pad.t - pad.b) / (maxY - minY));
    const ox = pad.l - minX * s + ((W - pad.l - pad.r) - (maxX - minX) * s) * (o.alignX == null ? 0.5 : o.alignX);
    const oy = pad.t - minY * s + ((H - pad.t - pad.b) - (maxY - minY) * s) * (o.alignY == null ? 1 : o.alignY);
    const project = (t, zf, h) => { const p = raw(t, zf, h); return [ox + p[0] * s, oy + p[1] * s]; };
    const P = [];
    for (let k = 0; k < nz; k++) { P.push([]); for (let i = 0; i < nx; i++) P[k].push(project(T(i), Z(k), Hh[k][i])); }
    const tAt = x => o.t0 + x / (nx - 1) * years;
    // Overlays (contours, crater rims) are bucketed by grid row so the painter's
    // order hides them behind nearer relief. Each frame keeps those the scan has reached.
    const rowOf = zf => Math.max(0, Math.min(nz - 2, Math.floor(zf * (nz - 1))));
    const contours = [];
    if (o.contours !== false) {
      const field = new Float32Array(nx * nz);
      for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) field[k * nx + i] = Hh[k][i];
      const step = o.contourStep || 0.07;
      let n = 1;
      for (let lv = step; lv < 1.15; lv += step, n++) {
        for (const ln of isolines(field, nx, nz, lv)) {
          for (let q = 0; q < ln.pts.length - 1; q++) {
            const p0 = ln.pts[q], p1 = ln.pts[q + 1];
            const xm = Math.max(p0[0], p1[0]);
            if (tAt(xm) >= o.now) continue;
            contours.push({
              xm, row: rowOf(Math.min(p0[1], p1[1]) / (nz - 1)),
              seg: { a: project(tAt(p0[0]), p0[1] / (nz - 1), lv), b: project(tAt(p1[0]), p1[1] / (nz - 1), lv), kind: n % 5 === 0 ? (lv < 0.3 ? 'indexLow' : 'index') : 'c' }
            });
          }
        }
      }
    }
    const rims = [];
    for (const cr of o.craters || []) {
      if (cr.t >= o.now) continue;
      const segs = [];
      const N = 48; let prev = null;
      for (let q = 0; q <= N; q++) {
        const th = q / N * Math.PI * 2;
        const t = cr.t + cr.r * Math.cos(th), zf = cr.z + cr.r * Math.sin(th) / 3.2;
        if (zf < 0 || zf > 1) { prev = null; continue; }
        const pt = project(t, zf, height(t, zf) + 0.01);
        if (prev) segs.push({ row: rowOf(Math.min(prev.z, zf)), seg: { a: prev.p, b: pt, kind: 'rim' } });
        prev = { p: pt, z: zf };
      }
      rims.push({ reach: (cr.t + cr.r - o.t0) / years, segs });
    }
    // light per grid point from a smoothed normal (central differences)
    function smooth(e0, e1, x) { const u = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return u * u * (3 - 2 * u); }
    const Lt = [];
    for (let k = 0; k < nz; k++) {
      Lt.push([]);
      for (let i = 0; i < nx; i++) {
        const i0 = Math.max(0, i - 1), i1 = Math.min(nx - 1, i + 1), k0 = Math.max(0, k - 1), k1 = Math.min(nz - 1, k + 1);
        const dhx = (Hh[k][i1] - Hh[k][i0]) / (i1 - i0), dhz = (Hh[k1][i] - Hh[k0][i]) / (k1 - k0);
        Lt[k].push(smooth(-0.15, 0.25, dhx * 14 + dhz * 2));
      }
    }
    // low sun from the left, continuous: each surveyed quad is split on a fixed diagonal (a→e)
    const c = o.colors, night = c.night || '#050608';
    const shadeABE = [], shadeAED = [];
    for (let k = 0; k < nz - 1; k++) {
      for (let i = 0; i < nx - 1; i++) {
        if (T(i) >= o.now) { shadeABE.push(null); shadeAED.push(null); continue; }
        shadeABE.push(mix(night, c.shade, (Lt[k][i] + Lt[k][i + 1] + Lt[k + 1][i + 1]) / 3));
        shadeAED.push(mix(night, c.shade, (Lt[k][i] + Lt[k + 1][i + 1] + Lt[k + 1][i]) / 3));
      }
    }
    return { years, perYear, nx, nz, T, Hh, P, project, height, contours, rims, shadeABE, shadeAED, glow: rgba(c.neon, 0.55) };
  }

  function isoTerrain(canvas, o) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== Math.round(W * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const key = W + 'x' + H + ' ' + JSON.stringify(o, withoutProgress);
    let g = isoCache.get(canvas);
    if (!g || g.key !== key) { g = isoGeometry(W, H, o); g.key = key; isoCache.set(canvas, g); }
    const { years, perYear, nx, nz, T, Hh, P, project, height, glow } = g;
    const prog = o.progress == null ? 1 : Math.max(0, Math.min(1, o.progress));
    const maxI = Math.floor(prog * (nx - 1));
    const c = o.colors;
    const lim = Math.min(nx - 1, maxI);
    const buckets = Array.from({ length: nz }, () => []);
    for (const sg of g.contours) if (sg.xm <= lim) buckets[sg.row].push(sg.seg);
    for (const cr of g.rims) { if (cr.reach > prog) continue; for (const sg of cr.segs) buckets[sg.row].push(sg.seg); }
    function drawBucket(list) {
      if (!list.length) return;
      ctx.setLineDash([]); ctx.strokeStyle = c.neon;
      for (const kind of ['c', 'indexLow', 'index', 'rim']) {
        const segs = list.filter(x => x.kind === kind);
        if (!segs.length) continue;
        ctx.globalAlpha = kind === 'c' ? 0.12 : kind === 'indexLow' ? 0.3 : kind === 'index' ? 0.75 : 1;
        ctx.lineWidth = kind === 'c' ? 1 : kind === 'rim' ? 1.5 : 1.25;
        ctx.shadowColor = glow; ctx.shadowBlur = kind === 'index' || kind === 'rim' ? 3 : 0;
        ctx.beginPath();
        for (const sg of segs) { ctx.moveTo(sg.a[0], sg.a[1]); ctx.lineTo(sg.b[0], sg.b[1]); }
        ctx.stroke();
      }
      ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    }
    function tri(p, q, r, col) {
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); ctx.closePath();
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 0.6; ctx.fill(); ctx.stroke();
    }
    // back-to-front: far rows first; within a row left to right
    for (let k = 0; k < nz - 1; k++) {
      for (let i = 0; i < lim; i++) {
        const a = P[k][i], b = P[k][i + 1], d = P[k + 1][i], e = P[k + 1][i + 1];
        const t = T(i);
        const surveyed = t < o.now;
        if (!surveyed) {
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(e[0], e[1]); ctx.lineTo(d[0], d[1]); ctx.closePath();
          ctx.fillStyle = c.ground; ctx.fill();
        } else {
          const q = k * (nx - 1) + i;
          tri(a, b, e, g.shadeABE[q]);
          tri(a, e, d, g.shadeAED[q]);
        }
        const yearLine = (i % perYear) === 0;
        if (surveyed) {
          ctx.setLineDash([]);
          ctx.strokeStyle = c.neon; ctx.globalAlpha = 0.07 + 0.22 * Math.min(1, Math.max(0, Hh[k][i]) * 1.2);
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          ctx.globalAlpha = yearLine ? 0.85 : 0.07;
          ctx.lineWidth = yearLine ? 1.4 : 1;
          if (yearLine) { ctx.shadowColor = glow; ctx.shadowBlur = 3; }
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(d[0], d[1]); ctx.stroke();
          ctx.shadowBlur = 0;
        } else {
          ctx.strokeStyle = c.dim; ctx.globalAlpha = yearLine ? 0.9 : 0.35;
          ctx.setLineDash(yearLine ? [] : [2, 4]); ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          if (yearLine) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); }
        }
        ctx.globalAlpha = 1;
      }
      drawBucket(buckets[k]);
    }
    ctx.setLineDash([]);
    // scan front: the survey laser, only while scanning
    if (prog < 1 && maxI > 0) {
      ctx.strokeStyle = c.neon; ctx.lineWidth = 2; ctx.globalAlpha = 1;
      ctx.beginPath(); for (let k = 0; k < nz; k++) { const p = P[k][maxI]; k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    }
    // front skirt (block edge) for surveyed part
    const front = nz - 1;
    ctx.beginPath();
    for (let i = 0; i <= maxI; i++) { const p = P[front][i]; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    const lastI = maxI, baseY = project(T(lastI), 1, -0.15)[1];
    ctx.lineTo(P[front][lastI][0], baseY);
    ctx.lineTo(project(o.t0, 1, -0.15)[0], project(o.t0, 1, -0.15)[1]);
    ctx.closePath();
    ctx.fillStyle = c.skirt; ctx.fill();
    ctx.strokeStyle = c.neon; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.5; ctx.shadowColor = glow; ctx.shadowBlur = 4;
    ctx.beginPath(); for (let i = 0; i <= maxI; i++) { const p = P[front][i]; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    // year labels on the front base
    if (o.labelYears !== false) {
      ctx.font = '500 11px "Martian Mono", monospace';
      for (let y = o.t0; y < o.t1; y++) {
        if ((y - o.t0) % (o.labelEvery || 1)) continue;
        const p = project(y, 1, -0.15);
        ctx.fillStyle = y < Math.ceil(o.now) ? c.label : c.faint;
        ctx.globalAlpha = (y - o.t0) / years <= prog + 0.01 ? 1 : 0;
        ctx.fillText(String(y), p[0] + 4, p[1] + 16);
        ctx.fillRect(p[0], p[1], 1, 7);
      }
      ctx.globalAlpha = 1;
    }
    return { project, height, nxProgressT: T(maxI) };
  }

  function hex2rgb(h) { const n = parseInt(h.replace('#', ''), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function rgba(h, a) { const [r, g, b] = hex2rgb(h); return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')'; }
  function mix(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; }

  window.Relief = { terrain, isolines, draw, imageField, range, mulberry32, isoTerrain };
})();
