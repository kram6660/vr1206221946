// end（s6_01–s6_02，片尾到 TL.dur）：
// s6_01 青色小人「你」手持黄色钥匙号码牌 138 **** 8899，黄色细线连着头顶三个账号方块（网盘/社交/支付，各挂一把锁）；
//        「回收」时细线断开，号码牌飞进右侧号码池（11位格子圆池，水位线「利用率 >50%」），池中一格亮黄，标签「号码 → 回收」。
// s6_02 三把锁变青色锁死，青色虚线框把小人和方块框成「你的数字身份」；一条通向号码池的灰虚线被红✕打断「不跟着转手」；
//        落版大字卡「号码可以回收，/ 数字身份不该跟着转手」，保持到片尾。
K.def('end', { acc: K.C.cyan, acc2: K.C.yellow, bg: '#04070c' }, (S, K) => {
  const { C, a, b, w, lerp, prog, smooth, bell, E, springIn, el, ap, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 6201, { floorY: 640 });
  el('style', null, document.head, `
.ne-plate{position:absolute;width:430px;height:96px;transform-style:flat}
.ne-plate .bd{position:absolute;left:0;top:0;width:345px;height:96px;border-radius:20px;border:5px solid ${C.yellow};background:rgba(20,18,2,.96);box-sizing:border-box;
 box-shadow:0 0 30px rgba(228,221,14,.6);font:900 42px/86px ${MONO};color:${C.yellow};text-align:center;white-space:nowrap;letter-spacing:1px}
.ne-plate svg{position:absolute;left:335px;top:22px}
.ne-app{position:absolute;width:150px;height:200px;transform-style:flat}
.ne-app .sq{position:absolute;left:0;top:0;width:150px;height:140px;border-radius:30px;border:5px solid var(--c);background:linear-gradient(180deg,#121a2c,#070b14);box-sizing:border-box;
 box-shadow:0 0 24px color-mix(in srgb,var(--c) 50%,transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.ne-app .sq span{font:900 34px/1.15 ${CJK};color:#e8ebef;white-space:nowrap}
.ne-app .lk{position:absolute;left:51px;top:138px;width:48px;height:60px}
.ne-pool{position:absolute;width:380px;height:380px;border-radius:50%;border:7px solid ${C.sky};background:#050a16;box-sizing:border-box;overflow:hidden;
 box-shadow:0 0 40px rgba(79,195,247,.45),inset 0 0 40px rgba(79,195,247,.25);transform-style:flat}
.ne-pool .wt{position:absolute;left:0;right:0;bottom:0;height:56%;background:linear-gradient(180deg,rgba(79,195,247,.42),rgba(45,44,195,.35))}
.ne-pool .gd{position:absolute;left:14px;top:14px;width:340px;height:340px;display:grid;grid-template-columns:repeat(11,1fr);gap:5px}
.ne-pool .gd i{display:block;border-radius:5px;background:rgba(232,235,239,.10)}
.ne-pool .gd i.on{background:rgba(79,195,247,.55)}
.ne-pool .gd i.hot{background:${C.yellow};box-shadow:0 0 14px ${C.yellow}}
.ne-pool .ln{position:absolute;left:0;right:0;height:5px;background:${C.orange};box-shadow:0 0 12px ${C.orange}}
.ne-pool .lt{position:absolute;left:50%;transform:translateX(-50%);padding:2px 14px;border-radius:12px;background:rgba(3,5,10,.92);border:3px solid ${C.orange};
 font:900 34px/1.2 ${CJK};color:${C.orange};white-space:nowrap}
.ne-ring{position:absolute;width:380px;height:380px;border-radius:50%;border:6px solid ${C.yellow};box-sizing:border-box;transform-style:flat}
.ne-frame{position:absolute;width:560px;height:690px;border-radius:40px;border:5px dashed ${C.cyan};background:rgba(55,207,213,.05);box-sizing:border-box;transform-style:flat}
.ne-title{position:absolute;padding:16px 40px 20px;border-radius:30px;background:rgba(4,5,10,.94);border:5px solid ${C.cyan};box-shadow:0 0 40px rgba(55,207,213,.35);
 text-align:center;white-space:nowrap;transform-style:flat}
.ne-title .l1{font:900 54px/1.25 ${CJK};color:#e8ebef}
.ne-title .l1 em{font-style:normal;color:${C.yellow}}
.ne-title .l2{font:900 76px/1.25 ${CJK};color:#e8ebef}
.ne-title .l2 em{font-style:normal;color:${C.cyan};text-shadow:0 0 12px rgba(55,207,213,.45)}
`);
  const KEY = `<svg width="90" height="52" viewBox="0 0 90 52"><path d="M0 16 H86 V36 H72 V48 H60 V36 H48 V44 H36 V36 H0 Z" fill="${C.yellow}" style="filter:drop-shadow(0 0 8px ${C.yellow})"/></svg>`;
  const lockSvg = (c) => `<svg class="lk" viewBox="0 0 48 60"><path d="M12 26 V17 A12 12 0 0 1 36 17 V26" fill="none" stroke="${c}" stroke-width="7"/><rect x="3" y="24" width="42" height="34" rx="7" fill="${c}"/><circle cx="24" cy="40" r="5" fill="#04070c"/></svg>`;
  const ICON = {
    net: `<svg width="64" height="44" viewBox="0 0 64 44"><path d="M16 40 H48 A12 12 0 0 0 50 16 A17 17 0 0 0 19 12 A13 13 0 0 0 8 27 A7 7 0 0 0 16 40 Z" fill="rgba(79,195,247,.25)" stroke="${C.sky}" stroke-width="4.5"/></svg>`,
    chat: `<svg width="60" height="48" viewBox="0 0 60 48"><path d="M8 4 H52 A6 6 0 0 1 58 10 V30 A6 6 0 0 1 52 36 H24 L12 46 V36 H8 A6 6 0 0 1 2 30 V10 A6 6 0 0 1 8 4 Z" fill="rgba(62,240,138,.25)" stroke="${C.green}" stroke-width="4.5"/></svg>`,
    pay: `<svg width="56" height="48" viewBox="0 0 56 48"><rect x="3" y="6" width="50" height="38" rx="7" fill="rgba(255,59,92,.22)" stroke="${C.red}" stroke-width="4.5"/><text x="28" y="37" text-anchor="middle" font-size="30" font-weight="900" fill="${C.red}" font-family="sans-serif">¥</text></svg>`,
  };
  const APPS = [['net', '网盘', C.sky], ['chat', '社交', C.green], ['pay', '支付', C.red]].map(([k, n, c]) => {
    const e = el('div', 'ne-app', S.world, `<div class="sq">${ICON[k]}<span>${n}</span></div>${lockSvg(c)}`);
    e.style.setProperty('--c', c); e.lk = e.querySelector('.lk'); e.c = c; return e;
  });
  const ME = K.person(S.world, C.cyan, '你', true);
  const PLATE = el('div', 'ne-plate', S.world, `<div class="bd">138 **** 8899</div>${KEY}`);
  const LL = K.lines(S.world, 1400, 2000);
  const TETH = APPS.map(() => K.path(LL, 'M 0 0', C.yellow, 4, '4 10'));
  const BIND = K.lb(S.world, C.yellow, '手机号+验证码');
  // 号码池
  const POOL = el('div', 'ne-pool', S.world, `<div class="wt"></div><div class="gd">${Array.from({ length: 121 }, () => '<i></i>').join('')}</div><div class="ln"></div><div class="lt">利用率 &gt;50%</div>`);
  const CELLS = [...POOL.querySelectorAll('.gd i')], PLN = POOL.querySelector('.ln'), PLT = POOL.querySelector('.lt');
  const RING = el('div', 'ne-ring', S.world);
  const POOLL = K.lb(S.world, C.sky, '号码池');
  const RECY = K.lb(S.world, C.yellow, '号码 → 回收');
  // 数字身份
  const FRAME = el('div', 'ne-frame', S.world);
  const IDL = K.lb(S.world, C.cyan, '你的数字身份');
  const XPATH = K.path(LL, 'M 0 0', 'rgba(232,235,239,.55)', 5, '10 12');
  const XM = K.xmark(S.world);
  const XL = K.lb(S.world, C.red, '不跟着转手');
  const TITLE = el('div', 'ne-title', S.world, `<div class="l1">号码可以<em>回收</em>，</div><div class="l2"><em>数字身份</em>不该跟着转手</div>`);

  // ---------- 时间
  const t0 = a('s6_01') - 0.35, t1 = a('s6_01'), tRec = w('s6_01', '回收'), b1 = b('s6_01');
  const t2 = a('s6_02'), tId = w('s6_02', '数字身份'), tNo = w('s6_02', '不该'), tZs = w('s6_02', '转手'), b2 = b('s6_02');
  const tEnd = (window.TL && window.TL.dur) || b2 + 1.5;
  const tSnap = tRec - 0.15, tFly0 = tRec - 0.05, tFly1 = tFly0 + 0.65;     // 断线、飞入池
  const tLock = t2 + 0.05;                                                    // 锁变青
  const tX = Math.min(tZs - 0.15, tNo + 0.35);                                // 红✕
  const tTitle = Math.min(tNo + 0.45, b2 - 0.6);
  K.HITS.push([tFly1, 0.25], [tLock + 0.1, 0.18], [tX + 0.05, 0.3], [tTitle + 0.08, 0.3]);

  // 布局
  const APOS = [[-400, -380], [-235, -420], [-70, -380]];
  const MEP = [-235, -90];
  const PLP = [0, 10];          // 号码牌中心（在手边）
  const POOLP = [290, -250];
  const kf = (x) => Math.min(1, x);
  const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

  S.update = (t) => {
    K.cam(S, FX.poseTrack([[t0, { dist: -40, yaw: -6, pitch: 3 }], [tFly1, { dist: 20, yaw: 3, pitch: 4 }, 'inOutSine'],
      [tId + 0.3, { dist: -10, yaw: -2, pitch: 5 }, 'inOutCubic'], [tTitle + 0.4, { dist: 15, yaw: 1, pitch: 4 }, 'inOutSine'], [tEnd, { dist: 35, yaw: 1, pitch: 3 }, 'inOutSine']], t), t, 6201, 0.8);
    S.bd.update(t, 0);
    FX.place(LL.e, { x: 0, y: 0, z: 5 });

    // ---- 小人
    const mk = springIn(t, t0 - 0.8, { freq: 1.8 });
    K.pc(ME, { x: MEP[0], y: MEP[1] + 4 * Math.sin(t * 2.2), z: lerp(-200, 0, kf(mk)), s: 1.15, o: 1 });

    // ---- 账号方块 + 锁
    const lockK = smooth(tLock, tLock + 0.35, t);
    APPS.forEach((e, i) => {
      const k = springIn(t, t0 - 0.9 + i * 0.12, { freq: 2.0 });
      const [x, y] = APOS[i];
      const pul = FX.pulse(t, tLock + i * 0.12, 0.05, 0.35);
      K.pc(e, { x, y: y + 6 * Math.sin(t * 2 + i), z: lerp(-250, 0, kf(k)), s: lerp(0.6, 1, kf(k)) * (1 + 0.08 * pul), rz: 3 * Math.sin(t * 1.4 + i * 2) * (1 - lockK), o: smooth(t0 - 0.9 + i * 0.12, t0 - 0.6 + i * 0.12, t) });
      const lc = t >= tLock + i * 0.12 ? C.cyan : e.c;
      e.lk.querySelector('path').setAttribute('stroke', lc); e.lk.querySelector('rect').setAttribute('fill', lc);
      e.lk.style.transform = `translateY(${(-10 * lockK).toFixed(1)}px) scale(${(1 + 0.35 * pul).toFixed(3)})`;
      e.lk.style.filter = `drop-shadow(0 0 ${(4 + 18 * pul + 6 * lockK).toFixed(1)}px ${lc})`;
    });

    // ---- 号码牌：手边 → 飞进号码池
    const fly = E.inOutCubic(smooth(tFly0, tFly1, t));
    const pk = springIn(t, t0 - 0.7, { freq: 1.9 });
    const fx = lerp(PLP[0], POOLP[0], fly), fy = lerp(PLP[1], POOLP[1], fly) - 260 * Math.sin(Math.PI * fly);
    K.pc(PLATE, { x: fx, y: fy + (fly < 0.01 ? 5 * Math.sin(t * 3) : 0), z: lerp(-200, 0, kf(pk)) + 120 * Math.sin(Math.PI * fly), s: lerp(1, 0.35, smooth(0.6, 1, fly)) * (1 + 0.06 * FX.pulse(t, t1, 0.05, 0.3)), rz: lerp(-4, 22, fly), o: smooth(t0 - 0.7, t0 - 0.45, t) * (1 - smooth(0.85, 1, fly)) });

    // 细线：号码牌 → 每把锁；「回收」时断开
    TETH.forEach((P, i) => {
      const [x, y] = APOS[i];
      const ax = PLP[0] - 120 + i * 60, ay = PLP[1] - 48, bx = x, by = y + 100;
      const brk = smooth(tSnap, tSnap + 0.3, t);
      const mx = (ax + bx) / 2, my = (ay + by) / 2 + 40 * brk;
      // 断开：两端各自缩回
      const cut = 1 - brk;
      const d = `M ${ax} ${ay} L ${lerp(ax, mx - 12, cut + 0.5 * (1 - cut) * 0).toFixed(1)} ${lerp(ay, my, cut).toFixed(1)} M ${lerp(bx, mx + 12, cut).toFixed(1)} ${lerp(by, my, cut).toFixed(1)} L ${bx} ${by}`;
      P.p.setAttribute('d', d);
      P.p.setAttribute('stroke-dashoffset', (-t * 50).toFixed(1));
      P.p.setAttribute('stroke', brk > 0.05 ? C.red : C.yellow);
      P.p.style.opacity = smooth(t0 - 0.5, t0 - 0.2, t) * (1 - smooth(tSnap + 0.2, tSnap + 0.45, t)) * 0.9;
    });
    const bk = springIn(t, t0 - 0.3, { freq: 2.3 });
    K.pc(BIND, { x: -235, y: -200, z: 60, s: lerp(1.4, 1, kf(bk)), o: ap(t, t0 - 0.3, tSnap + 0.2, 0.15) });

    // ---- 号码池
    const poolK = springIn(t, t0 - 0.6, { freq: 1.7 });
    const splash = FX.pulse(t, tFly1, 0.04, 0.4);
    K.pc(POOL, { x: POOLP[0], y: POOLP[1], z: lerp(-300, 0, kf(poolK)), s: lerp(0.7, 1, kf(poolK)) * (1 + 0.05 * splash), rz: 0, o: smooth(t0 - 0.6, t0 - 0.3, t) });
    const lvl = 56 + 2 * Math.sin(t * 2.6) + 3 * splash;
    POOL.querySelector('.wt').style.height = lvl.toFixed(1) + '%';
    const lnY = 366 * (1 - 0.5) - 2;
    PLN.style.top = lnY.toFixed(1) + 'px'; PLT.style.top = (lnY - 54).toFixed(1) + 'px';
    const hot = 82;
    CELLS.forEach((c, i) => {
      const on = rnd(i) < 0.55 || ((Math.floor(t * 3) + i) % 17 === 0);
      c.className = (i === hot && t >= tFly1) ? 'hot' : on ? 'on' : '';
    });
    K.pc(RING, { x: POOLP[0], y: POOLP[1], z: 20, s: 1 + 0.5 * prog(t, tFly1, tFly1 + 0.6), o: t < tFly1 ? 0 : 0.9 * (1 - prog(t, tFly1, tFly1 + 0.6)) });
    K.pc(POOLL, { x: POOLP[0], y: POOLP[1] - 232, z: 50, s: 1, o: smooth(t0 - 0.4, t0 - 0.2, t) });
    const rk = springIn(t, tFly1 - 0.1, { freq: 2.4 });
    K.pc(RECY, { x: POOLP[0], y: POOLP[1] + 232, z: 70, s: lerp(1.5, 1, kf(rk)) * (1 + 0.06 * FX.pulse(t, tFly1, 0.04, 0.3)), o: smooth(tFly1 - 0.15, tFly1, t) });

    // ---- 数字身份框
    const fk = springIn(t, tId - 0.15, { freq: 2.0 });
    K.pc(FRAME, { x: -235, y: -200, z: -10, s: lerp(1.15, 1, kf(fk)), o: smooth(tId - 0.2, tId, t) * (0.85 + 0.15 * Math.sin(t * 5)) });
    const ik = springIn(t, tId - 0.05, { freq: 2.4 });
    K.pc(IDL, { x: -235, y: -540, z: 70, s: lerp(1.5, 1, kf(ik)), o: smooth(tId - 0.15, tId, t) });

    // ---- 不跟着转手：通向号码池的虚线 + 红✕
    const xd = E.outCubic(smooth(tNo - 0.1, tNo + 0.35, t));
    const sx = 30, sy = -95, ex = lerp(sx, 140, xd), ey = lerp(sy, -165, xd);
    XPATH.p.setAttribute('d', `M ${sx} ${sy} L ${ex.toFixed(1)} ${ey.toFixed(1)}`);
    XPATH.p.setAttribute('stroke-dashoffset', (-t * 40).toFixed(1));
    XPATH.p.style.opacity = smooth(tNo - 0.15, tNo, t) * 0.9;
    const xk = springIn(t, tX, { freq: 2.6, damp: 0.5 });
    K.pc(XM, { x: 85, y: -130, z: 80, s: lerp(2, 0.62, kf(xk)), rz: lerp(-30, 0, kf(xk)), o: smooth(tX - 0.05, tX + 0.05, t) });
    const xlk = springIn(t, tX + 0.1, { freq: 2.4 });
    K.pc(XL, { x: 290, y: 85, z: 80, s: lerp(1.4, 1, kf(xlk)), o: smooth(tX, tX + 0.15, t) });

    // ---- 落版大字
    const tk = springIn(t, tTitle, { freq: 2.4, damp: 0.6 });
    K.pc(TITLE, { x: 0, y: 270, z: lerp(-300, 80, kf(tk)), s: lerp(1.3, 1, kf(tk)) * (1 + 0.012 * Math.sin((t - tTitle) * 2.4) * smooth(tTitle + 0.6, tTitle + 1, t)), rz: lerp(-4, 0, kf(tk)), o: smooth(tTitle - 0.1, tTitle + 0.05, t) });
  };
});
