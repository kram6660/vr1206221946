// wifi helpers (after gk.js): 路由器 K.router、手机 K.phone、云 K.cloud、密码本 K.book、人 K.person、深底标签 K.lb、来源 K.src、出现窗 K.ap
// 规矩（笔记107）：屏上字 ≥34px，标签深色底，不靠景深/色散显字。
(() => {
  const K = window.K, { el, smooth, clamp, lerp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  el('style', null, document.head, `
.wk-lb{position:absolute;padding:8px 22px;border-radius:16px;background:rgba(3,5,10,.94);border:3px solid var(--c);font:900 38px/1.2 ${CJK};color:var(--c);white-space:nowrap;transform-style:flat;box-shadow:0 0 18px color-mix(in srgb,var(--c) 45%,transparent)}
.wk-src{position:absolute;padding:6px 18px;border-radius:12px;background:rgba(3,5,10,.92);border:2px solid rgba(232,235,239,.35);font:700 34px/1.25 ${CJK};color:#dfe6ee;white-space:nowrap;transform-style:flat}
.wk-rt{position:absolute;width:260px;height:170px;transform-style:flat}
.wk-rt .bx{position:absolute;left:0;top:64px;width:260px;height:106px;border-radius:24px;border:5px solid var(--c);background:linear-gradient(180deg,#141d31,#070b14);box-shadow:0 0 30px color-mix(in srgb,var(--c) 55%,transparent)}
.wk-rt .an{position:absolute;top:0;width:12px;height:76px;border-radius:6px;background:var(--c);box-shadow:0 0 12px var(--c)}
.wk-rt .ld{position:absolute;top:122px;width:20px;height:20px;border-radius:50%;background:var(--l,#3ef08a);box-shadow:0 0 14px var(--l,#3ef08a)}
.wk-rt .wps{position:absolute;left:176px;top:106px;width:58px;height:44px;border-radius:10px;border:3px solid #e4dd0e;color:#e4dd0e;font:900 18px/38px ${MONO};text-align:center;opacity:0}
.wk-ph{position:absolute;width:210px;height:370px;border-radius:36px;border:5px solid var(--c);background:#04060c;box-shadow:0 0 30px color-mix(in srgb,var(--c) 50%,transparent);transform-style:flat}
.wk-ph .sc{position:absolute;left:12px;right:12px;top:38px;bottom:38px;border-radius:18px;background:linear-gradient(180deg,#0f1832,#070b18);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;font:900 36px/1.2 ${CJK};color:#e8ebef;text-align:center}
.wk-ph .btn{padding:8px 16px;border-radius:14px;background:var(--b,#37cfd5);color:#04060c;font:900 34px/1.2 ${CJK}}
.wk-cl{position:absolute;width:440px;height:250px;transform-style:flat}
.wk-cl svg{position:absolute;left:0;top:0}
.wk-cl .tx{position:absolute;left:0;right:0;top:118px;text-align:center;font:900 40px/1.2 ${CJK};color:#e8ebef}
.wk-bk{position:absolute;width:600px;height:380px;transform-style:preserve-3d}
.wk-bk .pg{position:absolute;top:0;width:296px;height:380px;border-radius:10px;border:4px solid var(--c);background:linear-gradient(180deg,#101828,#080c16);box-shadow:0 0 26px color-mix(in srgb,var(--c) 45%,transparent);transform-style:flat;overflow:hidden}
.wk-bk .pg i{display:block;margin:30px 26px 0;height:14px;border-radius:7px;background:rgba(232,235,239,.16)}
.wk-bk .pg b{display:block;margin:22px 20px 0;padding:10px 0;border-radius:12px;text-align:center;font:900 36px/1.2 ${CJK};color:#ff3b5c;background:rgba(255,59,92,.14);border:3px solid #ff3b5c}
.wk-bk .fl{position:absolute;left:300px;top:0;width:296px;height:380px;border-radius:10px;border:4px solid var(--c);background:linear-gradient(90deg,#0c1322,#151f36);transform-origin:0 50%;backface-visibility:visible;transform-style:flat}
.wk-bk .cap{position:absolute;left:0;right:0;top:-70px;text-align:center;font:900 40px/1.2 ${CJK};color:var(--c);white-space:nowrap}
.wk-ps{position:absolute;width:150px;height:200px;transform-style:flat}
.wk-ps .hd{position:absolute;left:43px;top:0;width:64px;height:64px;border-radius:50%;border:5px solid var(--c);background:#0a0f1c;box-shadow:0 0 16px var(--c)}
.wk-ps .bd{position:absolute;left:10px;top:76px;width:130px;height:120px;border-radius:65px 65px 18px 18px;border:5px solid var(--c);background:#0a0f1c;box-shadow:0 0 16px var(--c)}
.wk-ps .ph{position:absolute;left:96px;top:104px;width:44px;height:70px;border-radius:9px;background:#1a2238;border:3px solid #e8ebef}
.wk-ps .nm{position:absolute;left:-80px;width:310px;top:214px;text-align:center}
.wk-ck{position:absolute;display:flex;align-items:center;gap:22px;padding:22px 34px;border-radius:22px;background:rgba(4,6,12,.95);border:4px solid var(--c);font:900 44px/1.2 ${CJK};color:#e8ebef;white-space:nowrap;transform-style:flat}
.wk-ck i{display:block;width:56px;height:56px;border-radius:10px;border:5px solid var(--c);color:var(--c);font:900 46px/48px ${MONO};text-align:center;font-style:normal}
.wk-big{position:absolute;font:900 76px/1.15 ${CJK};color:var(--c);white-space:nowrap;padding:14px 34px;border-radius:24px;background:rgba(3,5,10,.9);border:5px solid var(--c);box-shadow:0 0 34px color-mix(in srgb,var(--c) 50%,transparent);transform-style:flat}
.wk-num{position:absolute;font:900 96px/1 ${MONO};color:var(--c);white-space:nowrap;text-shadow:0 0 12px color-mix(in srgb,var(--c) 70%,transparent);transform-style:flat}
.wk-x{position:absolute;font:900 150px/1 ${CJK};color:#ff3b5c;text-shadow:0 0 20px #ff3b5c;transform-style:flat}
`);
  const set = (e, c) => { e.style.setProperty('--c', c); return e; };
  K.ap = (t, t0, t1, f = 0.2) => smooth(t0 - f, t0, t) * (t1 == null ? 1 : 1 - smooth(t1 - f, t1, t));
  K.lb = (p, c, txt) => set(el('div', 'wk-lb', p, txt), c);
  K.src = (p, txt) => el('div', 'wk-src', p, txt);
  K.bigc = (p, c, txt) => set(el('div', 'wk-big', p, txt), c);
  K.num = (p, c, txt) => set(el('div', 'wk-num', p, txt), c);
  K.xmark = (p) => el('div', 'wk-x', p, '✕');
  K.check = (p, c, box, txt) => set(el('div', 'wk-ck', p, `<i>${box}</i><span>${txt}</span>`), c);
  K.router = (p, c, label) => {
    const e = set(el('div', 'wk-rt', p, `<div class="an" style="left:40px;transform:rotate(-12deg)"></div><div class="an" style="left:208px;transform:rotate(12deg)"></div><div class="bx"></div><div class="ld" style="left:34px"></div><div class="ld" style="left:68px"></div><div class="ld" style="left:102px"></div><div class="wps">WPS</div>`), c);
    if (label) { const l = K.lb(e, c, label); l.style.left = '50%'; l.style.top = '186px'; l.style.transform = 'translateX(-50%)'; }
    return e;
  };
  K.phone = (p, c, html) => { const e = set(el('div', 'wk-ph', p, `<div class="sc">${html || ''}</div>`), c); e.sc = e.firstChild; return e; };
  K.cloud = (p, c, txt) => {
    const e = set(el('div', 'wk-cl', p, `<svg width="440" height="250" viewBox="0 0 440 250"><path d="M100 230 H350 A75 75 0 0 0 362 82 A105 105 0 0 0 166 58 A80 80 0 0 0 52 150 A42 42 0 0 0 100 230 Z" fill="#0b1224" stroke="${c}" stroke-width="7" style="filter:drop-shadow(0 0 14px ${c})"/></svg><div class="tx">${txt}</div>`), c);
    return e;
  };
  // 密码本：左页静止、右页可翻（flip(k) k 为连续翻页进度，整数=停）
  K.book = (p, c, cap) => {
    const rows = (n) => Array.from({ length: n }, () => '<i></i>').join('');
    const e = set(el('div', 'wk-bk', p, `<div class="pg" style="left:0">${rows(9)}</div><div class="pg rp" style="left:304px">${rows(9)}</div><div class="fl">${rows(9)}</div>${cap ? `<div class="cap">${cap}</div>` : ''}`), c);
    const rp = e.querySelector('.rp'), fl = e.querySelector('.fl');
    e.flip = (k) => { const f = k - Math.floor(k); fl.style.transform = `rotateY(${(-180 * FX.E.inOutSine(f)).toFixed(1)}deg)`; fl.style.opacity = f > 0.001 && f < 0.999 ? 1 : 0; };
    e.page = (html) => { rp.innerHTML = html; };
    e.rp = rp; e.flip(0);
    return e;
  };
  K.person = (p, c, name, phone) => {
    const e = set(el('div', 'wk-ps', p, `<div class="hd"></div><div class="bd"></div>${phone ? '<div class="ph"></div>' : ''}`), c);
    if (name) { const l = K.lb(e, c, name); l.style.left = '50%'; l.style.top = '214px'; l.style.transform = 'translateX(-50%)'; }
    e.ph = e.querySelector('.ph');
    return e;
  };
})();
