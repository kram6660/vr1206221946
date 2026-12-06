// nat_full core: shared helpers for scene modules. Scenes: K.def(name,{acc,acc2,bg}, (S,K)=>{ ...build...; S.update=(t)=>{...} })
// t is GLOBAL seconds. Use K.a('s3_05') / K.b('s3_05') for the voice line's start/end (from voice/timeline.js -> window.TL).
(() => {
  const W = 1080, H = 1920;
  const { clamp, lerp, prog, smooth, bell, E } = FX;
  const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
  const stage = document.getElementById('stage');
  stage.classList.add('fx-stage'); stage.style.width = W + 'px'; stage.style.height = H + 'px';
  const C = { blue: '#2d2cc3', yellow: '#e4dd0e', cyan: '#37cfd5', pink: '#ffb8de', red: '#ff3b5c', orange: '#e6a047', green: '#3ef08a', sky: '#4fc3f7', white: '#e8ebef', purple: '#b06cff' };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const LINES = {}; (window.TL ? window.TL.lines : []).forEach((x) => (LINES[x.id] = x));
  const a = (id) => { if (!LINES[id]) throw new Error('no line ' + id); return LINES[id].a; };
  const b = (id) => { if (!LINES[id]) throw new Error('no line ' + id); return LINES[id].b; };
  // time of the k-th character (0..1 fraction or index into text) inside a line, linear estimate
  const at = (id, frac) => a(id) + (b(id) - a(id)) * (typeof frac === 'number' && frac <= 1 ? frac : (LINES[id].text.indexOf(frac) / LINES[id].text.length));
  const HITS = []; // [t, amount] camera-shake / flash beats; scenes push into K.HITS
  const SC = {};
  function scene(name, { acc, acc2, bg }) {
    const s = el('section', 'fx-scene', stage); s.id = 'sc-' + name;
    s.style.setProperty('--acc', acc); s.style.setProperty('--acc2', acc2); s.style.setProperty('--bg', bg);
    s.style.display = 'none';
    const world = el('div', 'fx-world', s), hudw = el('div', 'fx-world', s);
    return { name, el: s, world, hudw, acc };
  }
  function backdrop(world, seed, { floorY = 560, n = 90, near = 10 } = {}) {
    const g = el('div', 'bd-glow', world), gr = el('div', 'fx-grid', world);
    const P = FX.particles(el('div', 'fx-layer', world), { n, seed, box: [3400, 4400, 3000], zc: -800, sizes: [3, 9] });
    const F = FX.particles(el('div', 'fx-layer', world), { n: near, seed: seed + 100, box: [1500, 2600, 260], zc: 560, sizes: [16, 36] });
    return { update(t, focusZ = 0) {
      FX.place(g, { x: -1800, y: -1800, z: -1700 });
      FX.grid(gr, t, { floorY, size: 4400, cell: 120, scroll: 70, z: -1650 });
      P.update(t, { focusZ, k: 0.004, max: 8, rise: 30 }); F.update(t, { focusZ, k: 0.012, max: 10, rise: 40, alpha: 0.4 });
    } };
  }
  const cam = (S, pose, t, seed, amp = 1) => {
    const d = FX.drift(t, seed, amp), sh = FX.shake(t, HITS);
    S.world.style.transform = FX.cameraCSS(FX.addPose(pose, d, sh));
    S.hudw.style.transform = FX.cameraCSS(FX.addPose({ yaw: (pose.yaw || 0) * 0.3, pitch: (pose.pitch || 0) * 0.15, dist: clamp((pose.dist || 0) * 0.08, -200, 200) }, d, sh));
  };
  function slab(parent, text, size, width) { const s = el('div', 'ttl', parent); const face = FX.slab(s, text, { layers: 10, depth: 2.6 });
    [...s.children].forEach((c) => { c.style.width = width + 'px'; c.style.fontSize = size + 'px'; }); return { s, face, width }; }
  const springIn = (t, t0, o = {}) => FX.spring(t, t0, { freq: o.freq || 1.6, damp: o.damp || 0.55 });
  const pkt = (parent, c, txt) => { const p = el('div', 'pkt', parent, txt); p.style.setProperty('--c', c); return p; };
  const card = (parent, c, small, big) => { const e = el('div', 'card', parent, `<small>${small}</small>${big}`); e.style.setProperty('--c', c); return e; };
  const tag = (parent, c, txt) => { const e = el('div', 'tag', parent, txt); e.style.setProperty('--c', c); return e; };
  const stamp = (parent, c, txt) => { const e = el('div', 'stamp', parent, txt); e.style.setProperty('--c', c); return e; };
  const typed = (s, t, t0, cps = 22) => s.slice(0, clamp(Math.floor((t - t0) * cps), 0, s.length));
  const def = (name, opts, build) => { const S = scene(name, opts); S.opts = opts; build(S, window.K); if (!S.update) throw new Error('scene ' + name + ' has no update'); SC[name] = S; return S; };
  window.K = { W, H, C, rgb, el, stage, LINES, a, b, at, HITS, SC, scene, backdrop, cam, slab, springIn, pkt, card, tag, stamp, typed, def,
    clamp, lerp, prog, smooth, bell, E };
})();

// ---- nat1_use: baked screen recordings (window.REC from rec/manifest.js). Frames are blurred/cropped already, 1120x630 @15fps.
// const R = K.rec(parent, { w: 980, color: K.C.green, label: '实录 · easytier-cli peer' });
// in update: R.update(t)              -> shows whichever baked shot covers global time t (or the nearest one)
//            R.update(t, 'sh04')      -> force a shot id (time clamped into that shot)
//            FX.place(R.el, {...})    -> position it like any element. R.el is the card, R.img the picture.
// Pixel coords inside the picture: R.pt(x, y) maps a point in the 1120x630 picture to card-local px (for callouts drawn as children of R.el).
(() => {
  const K = window.K; K.PEND = [];
  const css = `.rec{position:absolute;left:0;top:0;border-radius:18px;overflow:visible;background:#05060c;border:3px solid var(--c);box-shadow:0 0 0 1px rgba(255,255,255,.06),0 0 34px color-mix(in srgb,var(--c) 55%,transparent),0 30px 80px rgba(0,0,0,.7)}
  .rec>img{display:block;border-radius:15px;width:100%;height:100%;object-fit:cover}
  .rec>.rbar{position:absolute;left:0;right:0;top:-46px;height:40px;display:flex;align-items:center;gap:10px;font:800 24px/1 "Noto Sans CJK SC",sans-serif;color:var(--c);letter-spacing:1px;white-space:nowrap}
  .rec>.rbar b{display:inline-block;width:14px;height:14px;border-radius:50%;background:#ff3b5c;box-shadow:0 0 12px #ff3b5c}
  .rec>.spd{position:absolute;right:14px;top:14px;padding:6px 14px;border-radius:10px;background:rgba(255,59,92,.92);color:#fff;font:900 26px/1 "Noto Sans CJK SC",sans-serif;display:none}`;
  K.el('style', null, document.head, css);
  const R = window.REC || { shots: [], fps: 15, w: 1120, h: 630 };
  const find = (t) => { let best = R.shots[0], bd = 1e9; for (const s of R.shots) { if (t >= s.t0 && t < s.t1) return s; const d = Math.min(Math.abs(t - s.t0), Math.abs(t - s.t1)); if (d < bd) { bd = d; best = s; } } return best; };
  K.rec = (parent, { w = 980, color = K.C.cyan, label = '实录' } = {}) => {
    const h = Math.round(w * R.h / R.w);
    const e = K.el('div', 'rec', parent); e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.setProperty('--c', color);
    const bar = K.el('div', 'rbar', e, `<b></b><span>${label}</span>`);
    const img = K.el('img', null, e); const spd = K.el('div', 'spd', e);
    let cur = '';
    const o = { el: e, img, bar, w, h,
      label(s) { bar.lastChild.textContent = s; },
      pt: (x, y) => [x * w / R.w, y * h / R.h],
      update(t, id) {
        const s = id ? R.shots.find((x) => x.id === id) : find(t); if (!s) return;
        const k = Math.max(0, Math.min(s.n - 1, Math.round((t - s.t0) * R.fps)));
        const src = `rec/${s.id}/${String(k).padStart(4, '0')}.jpg`;
        if (src !== cur) { cur = src; img.src = src; K.PEND.push(img.decode().catch(() => {})); }
        spd.style.display = s.speed >= 1.8 ? '' : 'none'; spd.textContent = '▶▶ ×' + (s.speed >= 2.5 ? Math.round(s.speed) : s.speed.toFixed(1));
      } };
    return o;
  };
})();
