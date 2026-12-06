// gigabit helpers (after nk.js): 测速表 K.gauge、关卡进度条 K.gbar、高速车道 K.road、端口 K.port
(() => {
  const K = window.K, { el, clamp, lerp, smooth } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  el('style', null, document.head, `
.gk-g{position:absolute;transform-style:flat}
.gk-g .v{position:absolute;left:0;width:100%;text-align:center;font:900 var(--vs,84px)/1 ${MONO};color:var(--c);text-shadow:0 0 18px var(--c)}
.gk-g .u{position:absolute;left:0;width:100%;text-align:center;font:700 26px/1 ${MONO};color:#e8ebef;opacity:.65;letter-spacing:2px}
.gk-g .l{position:absolute;left:0;width:100%;text-align:center;font:800 32px/1.2 "Noto Sans CJK SC",sans-serif;color:#e8ebef;white-space:nowrap}
.gk-bar{position:absolute;display:flex;gap:14px;transform-style:flat}
.gk-bar b{display:block;padding:8px 18px;border-radius:30px;border:3px solid #3a4558;font:800 26px/1.2 "Noto Sans CJK SC",sans-serif;color:#6f7f92;white-space:nowrap}
.gk-bar b.on{border-color:var(--c);color:#05060a;background:var(--c);box-shadow:0 0 22px var(--c)}
.gk-bar b.ok{border-color:#3ef08a;color:#3ef08a}
.gk-port{position:absolute;width:150px;height:200px;transform-style:flat}
.gk-port .h{position:absolute;left:15px;top:20px;width:120px;height:96px;border-radius:10px;background:#02040a;border:5px solid var(--c);box-shadow:0 0 18px var(--c),inset 0 0 14px rgba(0,0,0,.9)}
.gk-port .h:after{content:'';position:absolute;left:30px;bottom:-5px;width:50px;height:18px;background:#02040a;border:5px solid var(--c);border-bottom:0}
.gk-port .n{position:absolute;left:0;top:-30px;width:150px;text-align:center;font:800 28px/1 ${MONO};color:#e8ebef}
.gk-port .s{position:absolute;left:0;top:130px;width:150px;text-align:center;font:900 34px/1 ${MONO};color:var(--c);text-shadow:0 0 14px var(--c)}
.gk-port .led{position:absolute;left:65px;top:178px;width:20px;height:20px;border-radius:50%;background:var(--c);box-shadow:0 0 16px var(--c)}
`);
  // speed gauge: v in Mbps, max default 1000
  K.gauge = (parent, c, label, { r = 170, max = 1000, unit = 'Mbps', vs = 84 } = {}) => {
    const W = r * 2 + 40, e = el('div', 'gk-g', parent); e.style.setProperty('--c', c); e.style.setProperty('--vs', vs + 'px'); e.style.width = W + 'px'; e.style.height = W + 'px'; e.style.left = -W / 2 + 'px'; e.style.top = -W / 2 + 'px';
    const cx = W / 2, cy = W / 2, A0 = 150, SW = 240;
    const pt = (deg, rr) => [cx + rr * Math.cos(deg * Math.PI / 180), cy + rr * Math.sin(deg * Math.PI / 180)];
    const arc = (d0, d1, rr) => { const [x0, y0] = pt(d0, rr), [x1, y1] = pt(d1, rr); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${rr} ${rr} 0 ${d1 - d0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
    let ticks = ''; for (let i = 0; i <= 10; i++) { const d = A0 + SW * i / 10, [x0, y0] = pt(d, r - 6), [x1, y1] = pt(d, r - (i % 5 ? 22 : 36)); ticks += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#e8ebef" stroke-opacity=".5" stroke-width="${i % 5 ? 3 : 5}"/>`; }
    e.innerHTML = `<svg width="${W}" height="${W}" style="position:absolute;left:0;top:0;overflow:visible"><path d="${arc(A0, A0 + SW, r)}" fill="none" stroke="#1b2333" stroke-width="22" stroke-linecap="round"/><path class="fg" d="${arc(A0, A0 + SW, r)}" fill="none" stroke="${c}" stroke-width="22" stroke-linecap="round" style="filter:drop-shadow(0 0 12px ${c})"/>${ticks}<line class="nd" x1="${cx}" y1="${cy}" x2="${cx + r - 40}" y2="${cy}" stroke="#ffffff" stroke-width="8" stroke-linecap="round" style="filter:drop-shadow(0 0 8px #fff)"/><circle cx="${cx}" cy="${cy}" r="16" fill="${c}"/></svg>
      <div class="v" style="top:${cy + 40}px">0</div><div class="u" style="top:${cy + 40 + vs + 8}px">${unit}</div>${label ? `<div class="l" style="top:${W - 10}px">${label}</div>` : ''}`;
    const fg = e.querySelector('.fg'), nd = e.querySelector('.nd'), vv = e.querySelector('.v'), L = fg.getTotalLength ? fg.getTotalLength() : 1000;
    fg.setAttribute('stroke-dasharray', L);
    return { e, set(v, txt) { const k = clamp(v / max, 0, 1); fg.setAttribute('stroke-dashoffset', (L * (1 - k)).toFixed(1)); nd.setAttribute('transform', `rotate(${(A0 + SW * k).toFixed(2)} ${cx} ${cy})`); const s = txt !== undefined ? txt : String(Math.round(v)); if (vv.textContent !== s) vv.textContent = s; } };
  };
  // 5-gate progress bar; i = current (0..4)
  K.GATES = ['光猫', '网线', '路由器', 'WiFi', '设备'];
  K.gbar = (parent, i, c) => { const e = el('div', 'gk-bar', parent, K.GATES.map((g, j) => `<b class="${j === i ? 'on' : j < i ? 'ok' : ''}">${j + 1} ${g}</b>`).join('')); e.style.setProperty('--c', c); return e; };
  // ethernet port
  K.port = (parent, c, name, spd) => { const e = el('div', 'gk-port', parent, `<div class="n">${name}</div><div class="h"></div><div class="s">${spd}</div><div class="led"></div>`); e.style.setProperty('--c', c); e.style.left = '-75px'; e.style.top = '-100px'; return e; };
  // top-down highway: lanes n (1..10) animated; cars scroll
  K.road = (parent, { w = 640, h = 1200, n = 10 } = {}) => {
    const e = el('div', null, parent); e.style.cssText = `position:absolute;left:${-w / 2}px;top:${-h / 2}px;width:${w}px;height:${h}px;transform-style:flat`;
    const cv = el('canvas', null, e); cv.width = w; cv.height = h; cv.style.cssText = 'position:absolute;left:0;top:0';
    const g = cv.getContext('2d'); const cars = []; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 70; i++) cars.push({ l: Math.floor(rnd() * 10), y: rnd(), c: ['#4fc3f7', '#ffb8de', '#e4dd0e', '#3ef08a', '#b06cff', '#e6a047'][i % 6], v: 0.6 + rnd() * 0.5 });
    // draw(t, lanesAt(yFrac)->number of open lanes at that height, jam 0..1)
    return { e, draw(t, lanesAt, jam = 0) {
      g.clearRect(0, 0, w, h);
      const LW = (w - 40) / 10;
      for (let yy = 0; yy < h; yy += 8) { const k = lanesAt(yy / h); const half = LW * k / 2; g.fillStyle = 'rgba(20,28,44,.95)'; g.fillRect(w / 2 - half, yy, half * 2, 8); }
      g.strokeStyle = 'rgba(232,235,239,.35)'; g.lineWidth = 3; g.setLineDash([26, 22]); g.lineDashOffset = -t * 160;
      for (let i = 1; i < 10; i++) { g.beginPath(); for (let yy = 0; yy <= h; yy += 8) { const k = lanesAt(yy / h); const x = w / 2 - LW * k / 2 + LW * k * i / 10; yy ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
      g.setLineDash([]); g.lineWidth = 6; g.strokeStyle = '#37cfd5'; g.shadowColor = '#37cfd5'; g.shadowBlur = 16;
      for (const sd of [-1, 1]) { g.beginPath(); for (let yy = 0; yy <= h; yy += 8) { const x = w / 2 + sd * LW * lanesAt(yy / h) / 2; yy ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
      g.shadowBlur = 10;
      for (const c of cars) { let y = ((c.y - t * 0.12 * c.v * (1 - 0.85 * jam)) % 1 + 1) % 1; const k = lanesAt(y); const x = w / 2 - LW * k / 2 + LW * k * (c.l + 0.5) / 10; g.fillStyle = c.c; g.shadowColor = c.c; g.globalAlpha = k < 2 ? 0.6 : 1; const cw = Math.max(8, LW * k / 10 * 0.55); g.fillRect(x - cw / 2, y * h - 18, cw, 36); }
      g.globalAlpha = 1; g.shadowBlur = 0;
    } };
  };
})();
