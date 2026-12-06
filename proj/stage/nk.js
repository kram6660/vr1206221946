// nat1_practice shared helpers (loaded after core.js). Terminal cards that replicate real CLI output, gate icons, word timing.
(() => {
  const K = window.K, { el, clamp, smooth, lerp, springIn } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  el('style', null, document.head, `
.nk-term{position:absolute;border-radius:24px;background:linear-gradient(180deg,#0a1220,#05080f);border:3px solid var(--c);
 box-shadow:0 0 50px color-mix(in srgb,var(--c) 40%,transparent),inset 0 0 40px color-mix(in srgb,var(--c) 10%,transparent);color:#cfe3f2;font:500 var(--fs,30px)/1.5 ${MONO};white-space:pre;transform-style:flat;overflow:hidden}
.nk-term .bar{position:absolute;left:0;top:0;right:0;height:50px;border-bottom:2px solid color-mix(in srgb,var(--c) 40%,transparent);background:rgba(255,255,255,.03)}
.nk-term .bar i{position:absolute;top:16px;width:18px;height:18px;border-radius:50%}
.nk-term .bar b{position:absolute;left:120px;top:0;line-height:50px;font:700 22px/50px ${MONO};color:#e8ebef;opacity:.55;letter-spacing:1px}
.nk-term .tx{position:absolute;left:30px;top:68px;right:20px}
.nk-term .p{color:#3ef08a}.nk-term .d{color:#6f7f92}.nk-term .y{color:#e4dd0e;text-shadow:0 0 12px rgba(228,221,14,.6)}
.nk-term .g{color:#3ef08a;text-shadow:0 0 14px rgba(62,240,138,.7)}.nk-term .r{color:#ff4d6a;text-shadow:0 0 14px rgba(255,59,92,.6)}
.nk-term .c{color:#37cfd5;text-shadow:0 0 12px rgba(55,207,213,.6)}.nk-term .o{color:#ff9a3d;text-shadow:0 0 12px rgba(230,160,71,.6)}
.nk-term .pk{color:#ffb8de;text-shadow:0 0 12px rgba(255,184,222,.6)}.nk-term .pu{color:#c79bff;text-shadow:0 0 12px rgba(176,108,255,.6)}
.nk-term .m{color:#8a97a8;background:rgba(138,151,168,.18);border-radius:6px}
.nk-term .hl{background:color-mix(in srgb,var(--hc,#3ef08a) 22%,transparent);box-shadow:0 0 0 2px var(--hc,#3ef08a);border-radius:6px}
.nk-term .cur{display:inline-block;width:.55em;height:1.05em;background:#3ef08a;vertical-align:-.15em}
.nk-gate{position:absolute;width:240px;height:260px;left:-120px;top:-130px;transform-style:flat}
.nk-gate svg{position:absolute;left:0;top:0}
.nk-gl{position:absolute;left:0;top:268px;width:240px;text-align:center;font:900 34px/1.2 "Noto Sans CJK SC",sans-serif;color:var(--c);text-shadow:0 0 16px var(--c);white-space:nowrap}
.nk-gs{position:absolute;left:-30px;top:312px;width:300px;text-align:center;font:700 22px/1.2 ${MONO};color:#e8ebef;opacity:.6;white-space:nowrap}
.nk-note{position:absolute;font:700 24px/1.3 "Noto Sans CJK SC",sans-serif;color:#e8ebef;opacity:.7;white-space:nowrap;letter-spacing:1px;transform-style:flat}
.nk-big{position:absolute;font:900 64px/1.15 "Noto Sans CJK SC",sans-serif;color:var(--c);text-shadow:0 0 14px var(--c),0 0 34px color-mix(in srgb,var(--c) 40%,transparent);white-space:nowrap;transform-style:flat}
.nk-box{position:absolute;padding:20px 30px;border-radius:22px;border:4px solid var(--c);background:rgba(5,7,14,.92);color:#e8ebef;font:800 36px/1.35 "Noto Sans CJK SC",sans-serif;white-space:nowrap;box-shadow:0 0 34px color-mix(in srgb,var(--c) 60%,transparent);transform-style:flat}
.nk-box small{display:block;font:700 22px/1.4 ${MONO};letter-spacing:3px;color:var(--c);opacity:.9}
.nk-line{position:absolute;left:0;top:0;overflow:visible}
`);
  // terminal card
  K.term = (parent, { w = 900, h = 400, title = '', c = K.C.green, fs = 30 } = {}) => {
    const e = el('div', 'nk-term', parent, `<div class="bar"><i style="left:22px;background:#ff5f56"></i><i style="left:50px;background:#ffbd2e"></i><i style="left:78px;background:#27c93f"></i><b>${title}</b></div><div class="tx"></div>`);
    e.style.setProperty('--c', c); e.style.setProperty('--fs', fs + 'px'); e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.left = -w / 2 + 'px'; e.style.top = -h / 2 + 'px';
    const tx = e.querySelector('.tx'); let last = '';
    return { el: e, w, h, set(html) { if (html !== last) { tx.innerHTML = html; last = html; } } };
  };
  // progressive terminal: rows = [[t, html, typedPlainPrefix?]]; a row with typed text types at cps from t
  K.rows = (rows, t, cps = 26, cursor = true) => {
    let out = [], typing = false;
    for (const r of rows) {
      const [t0, html, typ] = r;
      if (t < t0) break;
      if (typ) { const n = Math.floor((t - t0) * cps); if (n < typ.length) { out.push(html.replace('%T', typ.slice(0, n).replace(/</g, '&lt;')) ); typing = true; break; } out.push(html.replace('%T', typ.replace(/</g, '&lt;'))); }
      else out.push(html);
    }
    let s = out.join('\n');
    if (cursor && (typing || Math.floor(t * 2.5) % 2)) s += '<span class="cur"></span>';
    return s;
  };
  // safe word time
  K.w = (id, s, off = 0) => { const tx = K.LINES[id] && K.LINES[id].text; if (!tx) throw new Error('no line ' + id); const i = tx.indexOf(s); if (i < 0) throw new Error('no word "' + s + '" in ' + id); return K.a(id) + (K.b(id) - K.a(id)) * i / tx.length + off; };
  // gate (门卫 = NAT): booth + arm. returns {g, arm, setOpen(k)}
  K.gate = (parent, c, label, sub) => {
    const g = el('div', 'nk-gate', parent);
    g.style.setProperty('--c', c);
    const id = 'gk' + (K._gk = (K._gk || 0) + 1);
    g.innerHTML = `<svg width="240" height="260" viewBox="0 0 240 260"><defs><filter id="${id}"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <g fill="none" stroke="${c}" stroke-linejoin="round"><g stroke-width="16" opacity=".45" filter="url(#${id})"><rect x="30" y="70" width="110" height="170" rx="10"/><path d="M18 74 L85 22 L152 74"/></g>
      <g stroke-width="7"><rect x="30" y="70" width="110" height="170" rx="10" fill="rgba(5,6,14,.9)"/><path d="M18 74 L85 22 L152 74"/><rect x="52" y="100" width="66" height="50" rx="6" fill="${c}" fill-opacity=".18"/></g>
      <rect x="150" y="196" width="16" height="44" rx="4" fill="${c}"/></g></svg>
      <div class="nk-armw" style="position:absolute;left:158px;top:200px;width:0;height:0"><div style="position:absolute;left:-8px;top:-8px;width:170px;height:16px;border-radius:8px;background:repeating-linear-gradient(90deg,#ff3b5c 0 28px,#f2f2f2 28px 56px);box-shadow:0 0 12px rgba(255,59,92,.7)"></div></div>
      ${label ? `<div class="nk-gl">${label}</div>` : ''}${sub ? `<div class="nk-gs">${sub}</div>` : ''}`;
    const arm = g.querySelector('.nk-armw');
    return { g, setOpen(k) { arm.style.transform = `rotate(${(-80 * k).toFixed(2)}deg)`; } };
  };
  K.note = (parent, txt) => el('div', 'nk-note', parent, txt);
  K.big = (parent, c, txt) => { const e = el('div', 'nk-big', parent, txt); e.style.setProperty('--c', c); return e; };
  K.box = (parent, c, small, big) => { const e = el('div', 'nk-box', parent, `${small ? `<small>${small}</small>` : ''}${big}`); e.style.setProperty('--c', c); return e; };
  // centered placement helper for elements with unknown size: measure once
  K.ctr = (e) => { if (!e._c) { e._c = [e.offsetWidth / 2, e.offsetHeight / 2]; } return e._c; };
  K.pc = (e, o) => { const [w2, h2] = K.ctr(e); FX.place(e, Object.assign({}, o, { x: (o.x || 0) - w2, y: (o.y || 0) - h2 })); };
  // svg line layer covering stage coords (origin center): path in stage coords
  K.lines = (parent, w = 1400, h = 2000) => { const e = el('div', 'svgp nk-line', parent, `<svg width="${w}" height="${h}" viewBox="${-w / 2} ${-h / 2} ${w} ${h}"></svg>`); e.style.left = -w / 2 + 'px'; e.style.top = -h / 2 + 'px'; return { e, svg: e.firstChild, w, h }; };
  K.path = (L, d, c, wdt = 6, dash) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', c); p.setAttribute('stroke-width', wdt); p.setAttribute('stroke-linecap', 'round'); p.style.filter = `drop-shadow(0 0 8px ${c})`; L.svg.appendChild(p); const len = p.getTotalLength ? p.getTotalLength() : 1000; if (dash) p.setAttribute('stroke-dasharray', dash); return { p, len, draw(k) { if (!dash) { p.setAttribute('stroke-dasharray', len); p.setAttribute('stroke-dashoffset', (len * (1 - clamp(k, 0, 1))).toFixed(1)); } p.style.opacity = k > 0.001 ? 1 : 0; } }; };
})();
