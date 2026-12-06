// _fx/fx.js — deterministic 3D camera + transition layer for render(t) video pages.
// Every function here is a pure function of its arguments (t in seconds). No Math.random, no Date.now,
// no CSS animations/transitions: randomness comes from FX.hash(seed). Load as a classic <script>.
// API summary: see README.md. Exposes window.FX.
(() => {
  const FX = {};
  // ---------------------------------------------------------------- math
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, k) => a + (b - a) * k;
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const smooth = (a, b, x) => { const k = prog(x, a, b); return k * k * (3 - 2 * k); };
  const bell = (p) => Math.sin(Math.PI * clamp(p));              // 0 -> 1 -> 0
  const E = {
    linear: (x) => x,
    inQuad: (x) => x * x, outQuad: (x) => 1 - (1 - x) * (1 - x),
    inOutQuad: (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2),
    inCubic: (x) => x ** 3, outCubic: (x) => 1 - (1 - x) ** 3,
    inOutCubic: (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2),
    inQuart: (x) => x ** 4, outQuart: (x) => 1 - (1 - x) ** 4,
    inOutQuart: (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2),
    inExpo: (x) => (x <= 0 ? 0 : 2 ** (10 * x - 10)), outExpo: (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x)),
    inOutExpo: (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 2 ** (20 * x - 10) / 2 : (2 - 2 ** (-20 * x + 10)) / 2),
    inOutSine: (x) => -(Math.cos(Math.PI * x) - 1) / 2, outSine: (x) => Math.sin((x * Math.PI) / 2),
    outBack: (x, s = 1.70158) => 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2,
    inBack: (x, s = 1.70158) => (s + 1) * x ** 3 - s * x * x,
    outElastic: (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 2 ** (-10 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  };
  const ease = (e) => (typeof e === 'function' ? e : E[e || 'inOutCubic']);
  Object.assign(FX, { clamp, lerp, prog, smooth, bell, E, ease });

  // ---------------------------------------------------------------- seeded randomness
  // integer hash -> [0,1). hash(a, b, c...) mixes any number of integers/floats.
  FX.hash = (...xs) => {
    let h = 0x811c9dc5 | 0;
    for (const x of xs) {
      let v = Math.floor(x * 1000003) | 0;
      h = Math.imul(h ^ v, 0x01000193); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
    }
    return ((h >>> 0) % 1000000) / 1000000;
  };
  FX.rng = (seed) => { let s = seed >>> 0 || 1; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  // smooth 1D value noise in [-1, 1]
  FX.noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(FX.hash(i, seed) * 2 - 1, FX.hash(i + 1, seed) * 2 - 1, u); };
  FX.fbm = (x, seed = 0) => FX.noise(x, seed) * 0.6 + FX.noise(x * 2.03, seed + 17) * 0.3 + FX.noise(x * 4.1, seed + 31) * 0.1;

  // ---------------------------------------------------------------- keyframe tracks + paths
  // track([[t0, v0], [t1, v1, ease], ...], t) : v may be number or array; the ease on key i shapes the segment (i-1 -> i)
  FX.track = (keys, t) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, v1, e] = keys[i];
      if (t <= t1) {
        const [t0, v0] = keys[i - 1], k = ease(e)(prog(t, t0, t1));
        return Array.isArray(v0) ? v0.map((a, j) => lerp(a, v1[j], k)) : lerp(v0, v1, k);
      }
    }
    return keys[keys.length - 1][1];
  };
  // object track: keys [[t, {x:..,yaw:..}, ease]] ; missing fields keep previous value
  FX.poseTrack = (keys, t) => {
    const fields = new Set(); keys.forEach((k) => Object.keys(k[1]).forEach((f) => fields.add(f)));
    const full = []; let prev = {};
    for (const [tt, v, e] of keys) { prev = { ...prev, ...v }; full.push([tt, prev, e]); }
    const out = {};
    for (const f of fields) out[f] = FX.track(full.map(([tt, v, e]) => [tt, v[f] ?? 0, e]), t);
    return out;
  };
  FX.bezier = (p0, p1, p2, p3, u) => { const a = 1 - u; return p0.map((_, i) => a * a * a * p0[i] + 3 * a * a * u * p1[i] + 3 * a * u * u * p2[i] + u * u * u * p3[i]); };
  // Catmull-Rom through points (array of arrays), u in [0,1]
  FX.spline = (pts, u) => {
    const n = pts.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i;
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)];
    return p1.map((_, k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * f + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f * f + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f * f * f));
  };
  // analytic damped spring 0 -> 1 started at t0 (pure; no integration)
  FX.spring = (t, t0, { freq = 2.2, damp = 0.55 } = {}) => {
    const x = t - t0; if (x <= 0) return 0;
    const w = 2 * Math.PI * freq, z = damp, wd = w * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w * x) * (Math.cos(wd * x) + (z * w / wd) * Math.sin(wd * x));
  };
  // impulse envelope: rises in `rise`, decays with time-constant `fall`
  FX.pulse = (t, t0, rise = 0.05, fall = 0.25) => { const a = t - t0; return a < 0 ? 0 : a < rise ? smooth(0, rise, a) : Math.exp(-(a - rise) / fall); };

  // ---------------------------------------------------------------- camera
  // Orbit camera. pose = {tx,ty,tz (target), yaw, pitch, roll (deg), dist (px, + = closer), x, y (screen-space pan px)}
  // applied to a "world" element centred in a perspective container.
  FX.cameraCSS = (p) => {
    const f = (v) => (v || 0).toFixed(3);
    return `translate3d(${f(p.x)}px,${f(p.y)}px,${f(p.dist)}px) rotateZ(${f(p.roll)}deg) rotateX(${f(p.pitch)}deg) rotateY(${f(p.yaw)}deg) translate3d(${f(-(p.tx || 0))}px,${f(-(p.ty || 0))}px,${f(-(p.tz || 0))}px)`;
  };
  // handheld drift: low-frequency fbm on every axis (amp in deg / px), deterministic by seed
  FX.drift = (t, seed = 1, amp = 1) => ({
    yaw: FX.fbm(t * 0.35, seed) * 1.6 * amp, pitch: FX.fbm(t * 0.31, seed + 5) * 1.1 * amp, roll: FX.fbm(t * 0.27, seed + 9) * 0.6 * amp,
    x: FX.fbm(t * 0.4, seed + 13) * 10 * amp, y: FX.fbm(t * 0.37, seed + 21) * 8 * amp, dist: FX.fbm(t * 0.22, seed + 29) * 24 * amp,
  });
  // trauma shake (Eiserloh): hits = [[t0, amount]], linear decay; shake = trauma^2 * noise(25Hz)
  FX.trauma = (t, hits, decay = 2.0) => hits.reduce((m, [t0, a]) => (t >= t0 ? Math.max(m, a - (t - t0) * decay) : m), 0);
  FX.shake = (t, hits, { decay = 2.0, px = 34, deg = 2.4, hz = 26, seed = 77 } = {}) => {
    const s = clamp(FX.trauma(t, hits, decay)) ** 2;
    return { x: s * px * FX.noise(t * hz, seed), y: s * px * FX.noise(t * hz, seed + 1), roll: s * deg * FX.noise(t * hz, seed + 2), yaw: s * deg * 0.6 * FX.noise(t * hz, seed + 3), pitch: s * deg * 0.6 * FX.noise(t * hz, seed + 4) };
  };
  FX.addPose = (...ps) => { const o = {}; for (const p of ps) for (const k in p) o[k] = (o[k] || 0) + p[k]; return o; };

  // ---------------------------------------------------------------- depth helpers
  // project a world z (relative to target plane, camera at distance P - dist) to an approximate depth
  // distance from focus; DOF blur in px with cap. Apply to LEAF elements only (filter flattens preserve-3d).
  FX.dofBlur = (z, focusZ, k = 0.012, max = 14) => Math.min(max, Math.abs(z - focusZ) * k);
  FX.place = (el, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, o, blur, bright } = {}) => {
    el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) rotateZ(${rz.toFixed(3)}deg) scale(${s.toFixed(4)})`;
    if (o !== undefined) el.style.opacity = clamp(o).toFixed(3);
    const f = [];
    if (blur !== undefined && blur > 0.05) f.push(`blur(${blur.toFixed(2)}px)`);
    if (bright !== undefined && Math.abs(bright - 1) > 0.005) f.push(`brightness(${bright.toFixed(3)})`);
    el.style.filter = f.join(' ');
  };

  // ---------------------------------------------------------------- particles / bokeh / grid
  // field(container, n, seed, box) creates n dots in a 3D box; update(t) drifts them (pure in t).
  FX.particles = (container, { n = 120, seed = 7, box = [2400, 3600, 2600], zc = -800, cls = 'fx-dot', speed = 40, sizes = [2, 7] } = {}) => {
    const r = FX.rng(seed), items = [];
    for (let i = 0; i < n; i++) {
      const el = document.createElement('i'); el.className = cls; container.appendChild(el);
      const s = lerp(sizes[0], sizes[1], r() ** 2.2);
      el.style.width = el.style.height = s.toFixed(1) + 'px';
      items.push({ el, x: (r() - 0.5) * box[0], y: (r() - 0.5) * box[1], z: zc + (r() - 0.5) * box[2], ph: r() * 6.28, v: 0.4 + r(), tw: r() });
    }
    return {
      items,
      update(t, { focusZ = 0, k = 0.006, max = 10, rise = speed, alpha = 1 } = {}) {
        for (const it of items) {
          const y = ((it.y - t * rise * it.v + box[1] * 50) % box[1]) - box[1] / 2;
          const x = it.x + Math.sin(t * 0.3 + it.ph) * 30;
          const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1.3 + it.tw * 2) + it.ph));
          it.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${it.z.toFixed(1)}px)`;
          // cheap DOF: a soft radial-gradient dot grows and dims with defocus instead of a per-dot blur filter
          const b = FX.dofBlur(it.z, focusZ, k, max);
          it.el.style.transform += ` scale(${(1 + b * 0.55).toFixed(2)})`;
          it.el.style.opacity = (tw * alpha / (1 + b * 0.22)).toFixed(3);
        }
      },
    };
  };
  // perspective floor grid: el is a big square div; we lay it down (rotateX 90) at y = floorY, scroll by t
  FX.grid = (el, t, { floorY = 600, size = 4000, cell = 120, scroll = 60, z = -600 } = {}) => {
    el.style.width = el.style.height = size + 'px';
    el.style.transform = `translate3d(${-size / 2}px,${floorY - size / 2}px,${z}px) rotateX(90deg)`;
    el.style.backgroundPosition = `0px ${((t * scroll) % cell).toFixed(2)}px`;
    el.style.backgroundSize = `${cell}px ${cell}px`;
  };

  // ---------------------------------------------------------------- 3D title slab (extruded text)
  // FX.slab(el, html, {layers, depth}) builds stacked copies (back layers darker) -> real thickness under perspective
  FX.slab = (el, html, { layers = 14, depth = 2.2, face = 'fx-slab-face', side = 'fx-slab-side' } = {}) => {
    el.classList.add('fx-slab'); el.innerHTML = '';
    for (let i = layers; i >= 1; i--) {
      const d = document.createElement('div'); d.className = side; d.innerHTML = html;
      d.style.transform = `translateZ(${(-i * depth).toFixed(2)}px)`;
      d.style.setProperty('--k', (i / layers).toFixed(3)); el.appendChild(d);
    }
    const f = document.createElement('div'); f.className = face; f.innerHTML = html; el.appendChild(f);
    return f;
  };
  // gold light sweep on a gradient-clipped face element: p in [0,1]
  FX.sweep = (faceEl, p, { band = 0.12, angle = 105, base = '#b4914d', hi = '#fff4d6', lo = '#7a5d2a' } = {}) => {
    const c = lerp(-0.3, 1.3, clamp(p)) * 100, b = band * 100;
    faceEl.style.backgroundImage = `linear-gradient(${angle}deg, ${lo} 0%, ${base} ${Math.max(0, c - b * 2.2)}%, ${base} ${c - b}%, ${hi} ${c}%, ${base} ${c + b}%, ${base} ${Math.min(100, c + b * 2.2)}%, ${lo} 100%)`;
  };

  // ---------------------------------------------------------------- DOM scene-card transitions
  // Scenes are full-frame elements inside a stage with `perspective` (+ preserve-3d). Each transition sets
  // transform/opacity/filter on the two scene cards for progress p in [0,1] (already eased inside).
  // reset(el): identity. All return nothing; call every frame while active.
  const T = {};
  const setCard = (el, tf, { o = 1, bright = 1, radius = 0, edge = 0, vis = true } = {}) => {
    el.style.visibility = vis ? 'visible' : 'hidden';
    el.style.transform = tf; el.style.opacity = clamp(o).toFixed(3);
    el.style.filter = Math.abs(bright - 1) > 0.005 ? `brightness(${bright.toFixed(3)})` : '';
    el.style.borderRadius = radius > 0.5 ? radius.toFixed(1) + 'px' : '';
    el.style.boxShadow = edge > 0.01 ? `0 0 0 ${(3 * edge).toFixed(2)}px rgba(180,145,77,${(0.95 * edge).toFixed(3)}), 0 0 ${(90 * edge).toFixed(1)}px rgba(180,145,77,${(0.35 * edge).toFixed(3)}), 0 40px 120px rgba(0,0,0,${(0.8 * edge).toFixed(3)})` : '';
  };
  T.reset = (el, vis = true) => setCard(el, 'none', { vis });
  // 3D flip around Y (or X): the card lifts back, shows a gold edge and rounded corners mid-way
  T.flip = (from, to, p, { axis = 'Y', lift = 520, W = 1080, dir = 1, e = 'inOutCubic' } = {}) => {
    const k = ease(e)(p), a = 180 * k * dir, b = bell(p);
    const z = -lift * b, s = 1 - 0.18 * b, r = 56 * b;
    const rot = axis === 'Y' ? 'rotateY' : 'rotateX';
    const shadeA = 1 - 0.55 * Math.abs(Math.sin((a * Math.PI) / 180)), shadeB = shadeA;
    setCard(from, `translateZ(${z}px) scale(${s}) ${rot}(${a}deg)`, { vis: k < 0.5, bright: shadeA, radius: r, edge: b });
    setCard(to, `translateZ(${z}px) scale(${s}) ${rot}(${a - 180 * dir}deg)`, { vis: k >= 0.5, bright: shadeB, radius: r, edge: b });
  };
  // cube: two adjacent faces of a cube (radius = W/2) rotate 90deg about Y, camera pulls back mid-way
  T.cube = (from, to, p, { W = 1080, dir = 1, pull = 0.45, e = 'inOutCubic' } = {}) => {
    const k = ease(e)(p), R = W / 2, back = -pull * R * bell(p) * 2;
    const a = -90 * k * dir, b = 90 * (1 - k) * dir;
    setCard(from, `translateZ(${back}px) translateZ(${-R}px) rotateY(${a}deg) translateZ(${R}px)`, { bright: 1 - 0.65 * k, radius: 30 * bell(p), edge: bell(p) * 0.8 });
    setCard(to, `translateZ(${back}px) translateZ(${-R}px) rotateY(${b}deg) translateZ(${R}px)`, { bright: 0.35 + 0.65 * k, radius: 30 * bell(p), edge: bell(p) * 0.8 });
  };
  // z-stack fly-in: the new card flies in from deep z (tilted) while the old one pushes past the camera
  T.zstack = (from, to, p, { depth = 2600, e = 'outExpo' } = {}) => {
    const k = ease(e)(p), ki = E.inCubic(p);
    setCard(from, `translateZ(${(ki * 900).toFixed(1)}px) rotateX(${(-8 * ki).toFixed(2)}deg)`, { o: 1 - smooth(0.35, 0.8, p), bright: 1 + 0.4 * ki });
    setCard(to, `translateZ(${(-depth * (1 - k)).toFixed(1)}px) rotateY(${(-28 * (1 - k)).toFixed(2)}deg) rotateX(${(14 * (1 - k)).toFixed(2)}deg)`, { o: smooth(0, 0.25, p), radius: 40 * (1 - k), edge: 1 - k });
  };
  // cover-flow: cards slide sideways on an arc, side card angled 55deg and pushed back
  T.coverflow = (from, to, p, { W = 1080, angle = 55, back = 420, dir = 1, e = 'inOutCubic' } = {}) => {
    const k = ease(e)(p);
    const pos = (d) => { const s = Math.sign(d), m = Math.min(1, Math.abs(d)); return `translateX(${(d * W * 0.78).toFixed(1)}px) translateZ(${(-back * m).toFixed(1)}px) rotateY(${(-s * angle * m).toFixed(2)}deg)`; };
    setCard(from, pos(-k * dir), { bright: 1 - 0.5 * k, radius: 40 * bell(p), edge: bell(p) });
    setCard(to, pos((1 - k) * dir), { bright: 0.5 + 0.5 * k, radius: 40 * bell(p), edge: bell(p) });
  };
  // push-through: camera rushes forward through the old card (it scales past us + blurs), new card lands
  T.push = (from, to, p, { e = 'inOutExpo' } = {}) => {
    const k = ease(e)(p);
    setCard(from, `translateZ(${(k * 1100).toFixed(1)}px)`, { o: 1 - smooth(0.3, 0.6, p) });
    setCard(to, `translateZ(${(-900 * (1 - k)).toFixed(1)}px)`, { o: smooth(0.35, 0.6, p) });
  };
  FX.T = T;

  // ---------------------------------------------------------------- timeline of shots + transitions
  // edl = { shots: [{id, scene, a, b}], cuts: [{at, dur, kind:'dom'|'gl', type, opts}] } (cut i is between shot i and i+1)
  // FX.edl(edl, t) -> { shot, local, cut: {i, p, from, to, kind, type, opts} | null }
  FX.edl = (edl, t) => {
    for (let i = 0; i < edl.cuts.length; i++) {
      const c = edl.cuts[i], a = c.at - c.dur / 2, b = c.at + c.dur / 2;
      if (t >= a && t < b) return { cut: { i, p: (t - a) / (b - a), from: edl.shots[i], to: edl.shots[i + 1], ...c }, shot: (t < c.at ? edl.shots[i] : edl.shots[i + 1]) };
    }
    let s = edl.shots[0];
    for (let i = 0; i < edl.shots.length; i++) if (t >= edl.shots[i].a) s = edl.shots[i];
    return { cut: null, shot: s };
  };

  window.FX = FX;
})();
