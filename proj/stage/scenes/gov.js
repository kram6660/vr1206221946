// gov（s4_01–s4_06）：有人在管。四段横移换镜：
// ① 大字「有人在管」→ 绿色「工信部」节点 + 黄签「2025年5月起」，两条引线连到 橙「运营商」营业厅 与 天蓝「互联网企业」App 群，绿色大卡「二次号码焕新」弹入；
// ② 左侧运营商营业厅，三块黄色号码牌（钥匙）落进「回收号码」堆，绿色扫描波从运营商发向右侧一排 App 方块（网盘/社交/支付/音乐App），锁逐个打开，标签「解绑✓」；
// ③ 「工信部 · 2026年1月公布」，两张数字卡：批量焕新号码「超 2.5亿个」（号码牌流过）、解绑应用「超 10亿次」，角标「新华社 · 2026-04-09」；
// ④ 青色新号主拿手机点「一键解绑」，右侧方格墙逐格点亮到「258款 常用App」+ 黄签「到2026年第二季度」，角标「工信部 · 2026-08-13」；
//    s4_06 镜头后拉，方格缩小，四周铺满成片灰色「冷门应用 · 网站」格子，绿波只照亮中间一小块，红戳「很难一一通知到」。
K.def('gov', { acc: K.C.green, acc2: K.C.yellow, bg: '#04080a' }, (S, K) => {
  const { C, a, b, w, lerp, smooth, E, springIn, el, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 4404, { floorY: 640 });
  el('style', null, document.head, `
.gv-np{position:absolute;display:flex;align-items:center;transform-style:flat;filter:drop-shadow(0 0 14px rgba(228,221,14,.55))}
.gv-np .pl{padding:10px 22px;border-radius:16px;background:#151404;border:4px solid #e4dd0e;font:900 40px/1.2 ${MONO};color:#f3ee6a;white-space:nowrap;letter-spacing:1px}
.gv-np .sh{width:26px;height:22px;background:#e4dd0e}
.gv-np .bt{width:96px;height:22px;background:#e4dd0e;clip-path:polygon(0 0,100% 0,100% 100%,86% 100%,86% 55%,72% 55%,72% 100%,52% 100%,52% 55%,36% 55%,36% 100%,0 100%)}
.gv-ops{position:absolute;width:300px;height:300px;transform-style:flat}
.gv-ops .tw{position:absolute;left:226px;top:0;width:12px;height:120px;background:#e6a047;box-shadow:0 0 12px #e6a047}
.gv-ops .tw:before{content:'';position:absolute;left:-14px;top:-10px;width:40px;height:40px;border-radius:50%;border:5px solid #e6a047;border-left-color:transparent;border-bottom-color:transparent;transform:rotate(-45deg)}
.gv-ops .rf{position:absolute;left:10px;top:80px;width:280px;height:54px;background:#e6a047;clip-path:polygon(8% 100%,50% 0,92% 100%);opacity:.95}
.gv-ops .bx{position:absolute;left:30px;top:130px;width:240px;height:170px;border-radius:12px;border:6px solid #e6a047;background:linear-gradient(180deg,#22160a,#0c0804);box-shadow:0 0 30px rgba(230,160,71,.5);box-sizing:border-box}
.gv-ops .dr{position:absolute;left:94px;top:196px;width:52px;height:98px;border-radius:8px 8px 0 0;background:#e6a047;opacity:.8}
.gv-ops .wn{position:absolute;top:156px;width:46px;height:40px;border-radius:6px;background:rgba(230,160,71,.35);border:3px solid #e6a047}
.gv-ops .nm{position:absolute;left:50%;top:316px;transform:translateX(-50%)}
.gv-app{position:absolute;width:150px;height:150px;border-radius:34px;border:5px solid var(--c);background:color-mix(in srgb,var(--c) 18%,#05070c);box-shadow:0 0 26px color-mix(in srgb,var(--c) 55%,transparent);box-sizing:border-box;transform-style:flat;text-align:center}
.gv-app i{display:block;margin-top:14px;font:900 56px/64px ${CJK};font-style:normal;color:var(--c)}
.gv-app b{display:block;font:900 34px/1.2 ${CJK};color:#eef2f6;white-space:nowrap}
.gv-app.sm{width:120px;height:120px;border-radius:28px}
.gv-app.sm i{margin-top:24px;font-size:58px}
.gv-lk{position:absolute;width:84px;height:96px;transform-style:flat}
.gv-lk .s{position:absolute;left:16px;top:0;width:52px;height:56px;border-radius:26px 26px 0 0;border:10px solid var(--c);border-bottom:0;box-sizing:border-box;transform-origin:85% 100%}
.gv-lk .d{position:absolute;left:0;top:40px;width:84px;height:56px;border-radius:12px;background:var(--c);box-shadow:0 0 16px var(--c)}
.gv-lk .d:after{content:'';position:absolute;left:36px;top:14px;width:12px;height:24px;border-radius:6px;background:#1a1606}
.gv-ok{position:absolute;padding:8px 18px;border-radius:14px;background:rgba(3,10,6,.95);border:3px solid #3ef08a;font:900 36px/1.2 ${CJK};color:#3ef08a;white-space:nowrap;transform-style:flat;box-shadow:0 0 18px rgba(62,240,138,.45)}
.gv-st{position:absolute;width:880px;height:230px;border-radius:28px;background:rgba(4,8,8,.95);border:5px solid var(--c);box-shadow:0 0 36px color-mix(in srgb,var(--c) 45%,transparent);box-sizing:border-box;transform-style:flat;overflow:hidden}
.gv-st .cp{position:absolute;left:40px;top:26px;font:900 40px/1.2 ${CJK};color:#dfe7ee;white-space:nowrap}
.gv-st .v{position:absolute;right:40px;top:76px;font:900 120px/1 ${MONO};color:var(--c);text-shadow:0 0 14px color-mix(in srgb,var(--c) 70%,transparent);white-space:nowrap}
.gv-st .v small{font:900 52px/1 ${CJK};margin-left:6px}
.gv-st .v em{font:900 52px/1 ${CJK};font-style:normal;margin-right:12px;color:#dfe7ee;text-shadow:none}
.gv-st .ic{position:absolute;left:40px;top:110px;display:flex;gap:12px}
.gv-tk{position:absolute;width:44px;height:44px;border-radius:12px;background:rgba(62,240,138,.15);border:3px solid #3ef08a;font:900 30px/38px ${CJK};color:#3ef08a;text-align:center;transform-style:flat}
.gv-ph{position:absolute;width:290px;height:440px;border-radius:40px;border:6px solid #37cfd5;background:#04060c;box-shadow:0 0 30px rgba(55,207,213,.5);box-sizing:border-box;transform-style:flat}
.gv-ph .sc{position:absolute;left:14px;right:14px;top:40px;bottom:40px;border-radius:20px;background:linear-gradient(180deg,#0d1a2a,#060b14)}
.gv-ph .np{position:absolute;left:0;right:0;top:40px;text-align:center;font:900 34px/1.2 ${MONO};color:#e4dd0e;white-space:nowrap}
.gv-ph .bn{position:absolute;left:16px;right:16px;top:150px;padding:18px 0;border-radius:18px;background:#3ef08a;color:#03140a;font:900 36px/1.2 ${CJK};text-align:center;white-space:nowrap;box-shadow:0 0 22px rgba(62,240,138,.6)}
.gv-ph .rw{position:absolute;left:22px;right:22px;height:16px;border-radius:8px;background:rgba(232,235,239,.12)}
.gv-fg{position:absolute;width:68px;height:68px;border-radius:50%;border:5px solid #e8ebef;background:rgba(232,235,239,.15);transform-style:flat}
.gv-cv{position:absolute;transform-style:flat}
.gv-bad{position:absolute;padding:10px 32px;border-radius:20px;background:rgba(18,3,7,.95);border:5px solid #ff3b5c;font:900 60px/1.2 ${CJK};color:#ff6b84;white-space:nowrap;box-shadow:0 0 30px rgba(255,59,92,.5);transform-style:flat}
`);
  // ---------- 构件
  const plate = (p, txt) => el('div', 'gv-np', p, `<div class="pl">${txt}</div><div class="sh"></div><div class="bt"></div>`);
  const ops = (p) => el('div', 'gv-ops', p, `<div class="tw"></div><div class="rf"></div><div class="bx"></div><div class="wn" style="left:48px"></div><div class="wn" style="left:206px"></div><div class="dr"></div>`);
  const APPS = [[C.sky, '☁', '网盘'], [C.green, '…', '社交'], [C.red, '¥', '支付'], [C.pink, '♪', '音乐App']];
  const app = (p, [c, ic, nm], sm) => { const e = el('div', 'gv-app' + (sm ? ' sm' : ''), p, `<i>${ic}</i>${sm ? '' : `<b>${nm}</b>`}`); e.style.setProperty('--c', c); return e; };
  const lock = (p) => { const e = el('div', 'gv-lk', p, '<div class="s"></div><div class="d"></div>'); e.style.setProperty('--c', C.yellow); e.sh = e.firstChild; return e; };

  // ---------- ① 有人在管 / 工信部 / 二次号码焕新
  const HD = K.bigc(S.world, C.green, '有人在管'); HD.style.fontSize = '92px';
  const MIIT = K.lb(S.world, C.green, '工信部'); MIIT.style.fontSize = '58px'; MIIT.style.padding = '12px 40px';
  const DATE = K.lb(S.world, C.yellow, '2025年5月起'); DATE.style.fontSize = '40px';
  const OPS0 = ops(S.world); const OPS0L = K.lb(S.world, C.orange, '运营商');
  const NETA = [0, 1, 2].map((i) => app(S.world, APPS[i], true));
  const NETL = K.lb(S.world, C.sky, '互联网企业');
  const L0 = K.lines(S.world, 1400, 1400);
  const P0a = K.path(L0, 'M 0 -190 C -60 -120, -250 -150, -270 -60', C.green, 6), P0b = K.path(L0, 'M 0 -190 C 60 -120, 250 -150, 270 -60', C.green, 6);
  const RENEW = K.bigc(S.world, C.green, '二次号码焕新'); RENEW.style.fontSize = '84px';
  // ---------- ② 回收号码 → 批量推给 App 解绑
  const H1 = K.lb(S.world, C.orange, '放号前'); H1.style.fontSize = '46px';
  const OPS1 = ops(S.world); const OPS1L = K.lb(S.world, C.orange, '运营商');
  const NUMS = ['138 **** 8899', '159 **** 2407', '186 **** 5310'];
  const PL1 = NUMS.map((n) => plate(S.world, n));
  const RECL = K.lb(S.world, C.yellow, '回收号码');
  const L1 = K.lines(S.world, 1400, 1600);
  const WAVES = [0, 1, 2, 3].map(() => K.path(L1, 'M 0 0', C.green, 8));
  const PUSH = K.lb(S.world, C.green, '批量推送'); PUSH.style.fontSize = '42px';
  const APP1 = APPS.map((d) => app(S.world, d));
  const LK1 = APPS.map(() => lock(S.world));
  const OK1 = APPS.map(() => el('div', 'gv-ok', S.world, '解绑✓'));
  // ---------- ③ 数字卡
  const H2 = K.lb(S.world, C.green, '工信部 · 2026年1月公布'); H2.style.fontSize = '44px';
  const ST1 = el('div', 'gv-st', S.world, '<div class="cp">批量焕新的号码</div><div class="v"></div>'); ST1.style.setProperty('--c', C.yellow);
  const ST2 = el('div', 'gv-st', S.world, '<div class="cp">解绑应用</div><div class="v"></div><div class="ic"></div>'); ST2.style.setProperty('--c', C.green);
  const V1 = ST1.querySelector('.v'), V2 = ST2.querySelector('.v');
  const PL2 = [0, 1, 2, 3].map((i) => { const p = plate(ST1, ['138 ****', '159 ****', '186 ****', '177 ****'][i]); p.querySelector('.pl').style.fontSize = '34px'; return p; });
  const TK2 = [0, 1, 2, 3, 4, 5].map(() => el('div', 'gv-tk', ST2.querySelector('.ic'), '✓'));
  const SRC2 = K.src(S.world, '新华社 · 2026-04-09');
  // ---------- ④ 一键解绑 + 258 款 / 冷门应用
  const NEW = K.person(S.world, C.cyan, '新号主');
  const PH = el('div', 'gv-ph', S.world, `<div class="sc"></div><div class="np">138 **** 8899</div><div class="bn">一键解绑</div><div class="rw" style="top:262px"></div><div class="rw" style="top:296px;right:70px"></div><div class="rw" style="top:330px;right:110px"></div>`);
  const BTN = PH.querySelector('.bn');
  const FG = el('div', 'gv-fg', S.world);
  const CVW = 1000, CVH = 760;
  const CVE = el('div', 'gv-cv', S.world); CVE.style.width = CVW + 'px'; CVE.style.height = CVH + 'px';
  const CV = el('canvas', null, CVE); CV.width = CVW; CV.height = CVH; const G = CV.getContext('2d');
  const Q = K.lb(S.world, C.yellow, '到2026年第二季度'); Q.style.fontSize = '40px';
  const N258 = K.bigc(S.world, C.green, '0 款'); N258.style.fontSize = '84px';
  const N258S = K.lb(S.world, C.green, '常用App'); N258S.style.fontSize = '44px';
  const SRC3 = K.src(S.world, '工信部 · 2026-08-13');
  const COLD = K.lb(S.world, C.white, '冷门应用 · 网站 · 数量庞大'); COLD.style.fontSize = '44px'; COLD.style.color = '#c4ccd8'; COLD.style.borderColor = '#7d8a9c';
  const BAD = el('div', 'gv-bad', S.world, '很难一一通知到');

  // ---------- 时间
  const T0 = a('s4_01') - 0.35, TE = a('s5_01') - 0.35;
  const tHd = a('s4_01');
  const t2 = a('s4_02'), tDate = w('s4_02', '2025'), tMiit = w('s4_02', '工信部'), tOps = w('s4_02', '运营商'), tNet = w('s4_02', '互联网企业'), tRen = w('s4_02', '二次号码焕新');
  const t3 = a('s4_03'), tOps1 = w('s4_03', '运营商'), tRec = w('s4_03', '回收'), tPush = w('s4_03', '批量推'), tUnb = w('s4_03', '解绑');
  const t4 = a('s4_04'), tH2 = w('s4_04', '2026年'), tN1 = w('s4_04', '2.5亿'), tN2 = w('s4_04', '解绑应用'), tN2v = w('s4_04', '10亿');
  const t5 = a('s4_05'), tTap = w('s4_05', '一键解绑'), tQ = w('s4_05', '2026年'), tN3 = w('s4_05', '258'), tApp = w('s4_05', '常用App');
  const t6 = a('s4_06'), tCold = w('s4_06', '冷门'), tBig = w('s4_06', '数量庞大'), tBad = w('s4_06', '很难');
  const tUn = APPS.map((_, i) => tPush + 0.25 + i * 0.38);
  K.HITS.push([tHd + 0.05, 0.3], [tRen + 0.05, 0.4], [tN1 + 0.6, 0.25], [tN2v + 0.25, 0.3], [tN3 + 0.6, 0.3], [tBad, 0.45]);
  const GAP = 1300;
  const seg = [T0, t3 - 0.35, t4 - 0.35, t5 - 0.35];
  const pan = (t) => { let p = 0; for (let i = 1; i < seg.length; i++) p += E.inOutCubic(smooth(seg[i] - 0.35, seg[i] + 0.3, t)); return p * GAP; };
  const vis = (t, g) => 1 - smooth(500, 1100, Math.abs(g * GAP - pan(t)));
  const sp = (t, t0, f = 2.2, d = 0.55) => Math.min(1, springIn(t, t0, { freq: f, damp: d }));
  const spr = (t, t0, f = 2.2, d = 0.5) => springIn(t, t0, { freq: f, damp: d });
  const txt = (e, s) => { if (e._t !== s) { e.innerHTML = s; e._t = s; } };

  // 方格墙：258 格（18 列）居中，zoom 0→1 时格子缩小，四周铺灰格
  const COLS = 18, NAPP = 258, ROWS = Math.ceil(NAPP / COLS);
  const PAL = ['#4fc3f7', '#3ef08a', '#ff3b5c', '#ffb8de', '#e4dd0e', '#b06cff', '#37cfd5', '#e6a047'];
  const hsh = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const rr = (x, y, s, r) => { G.beginPath(); G.moveTo(x + r, y); G.arcTo(x + s, y, x + s, y + s, r); G.arcTo(x + s, y + s, x, y + s, r); G.arcTo(x, y + s, x, y, r); G.arcTo(x, y, x + s, y, r); G.closePath(); };
  const drawWall = (t, lit, zoom, coldK, wave) => {
    G.clearRect(0, 0, CVW, CVH);
    const pitch = lerp(36, 16, E.inOutCubic(zoom)), cs = pitch * 0.78;
    const bw = COLS * pitch, bh = ROWS * pitch, bx = (CVW - bw) / 2, by = (CVH - bh) / 2;
    // 灰色冷门格
    if (coldK > 0.001) {
      const c0 = Math.floor(-bx / pitch) - 1, c1 = Math.ceil((CVW - bx) / pitch) + 1, r0 = Math.floor(-by / pitch) - 1, r1 = Math.ceil((CVH - by) / pitch) + 1;
      for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) {
        if (c >= 0 && c < COLS && r >= 0 && r < ROWS) continue;
        const x = bx + c * pitch, y = by + r * pitch;
        if (x < -pitch || y < -pitch || x > CVW || y > CVH) continue;
        const id = (r + 100) * 997 + (c + 100), h = hsh(id);
        const d = Math.hypot(x + cs / 2 - CVW / 2, y + cs / 2 - CVH / 2) / (CVW * 0.62);
        const k = clamp((coldK * 1.25 - d * 0.9 - h * 0.25) * 4);
        if (k <= 0) continue;
        G.globalAlpha = k * (0.55 + 0.25 * h);
        G.fillStyle = '#1a2130'; rr(x, y, cs, cs * 0.22); G.fill();
        G.strokeStyle = h > 0.85 ? '#7d6a8c' : '#4a5568'; G.lineWidth = 2; G.stroke();
      }
      G.globalAlpha = 1;
    }
    // 258 常用 App
    for (let i = 0; i < NAPP; i++) {
      const c = i % COLS, r = Math.floor(i / COLS), x = bx + c * pitch, y = by + r * pitch;
      const on = i < lit;
      G.fillStyle = on ? PAL[(i * 7 + r) % PAL.length] : '#141a24';
      G.globalAlpha = on ? 0.9 : 0.6;
      rr(x, y, cs, cs * 0.24); G.fill();
      if (!on) { G.strokeStyle = '#2b3546'; G.lineWidth = 2; G.stroke(); }
    }
    G.globalAlpha = 1;
    // 绿框 + 绿波
    const g = smooth(0, 0.3, lit / NAPP);
    if (g > 0) { G.strokeStyle = '#3ef08a'; G.lineWidth = 5; G.shadowColor = '#3ef08a'; G.shadowBlur = 18; G.globalAlpha = g;
      G.beginPath(); G.rect(bx - 10, by - 10, bw + 12, bh + 12); G.stroke(); G.shadowBlur = 0; G.globalAlpha = 1; }
    if (wave > 0.001) {
      for (let k = 0; k < 3; k++) {
        const u = ((t * 0.55 + k / 3) % 1), R = lerp(40, Math.max(bw, bh) * 0.95, u);
        G.strokeStyle = '#3ef08a'; G.lineWidth = 5; G.globalAlpha = wave * 0.7 * (1 - u);
        G.beginPath(); G.arc(CVW / 2, CVH / 2, R, 0, Math.PI * 2); G.stroke();
      }
      G.globalAlpha = 1;
    }
  };

  S.update = (t) => {
    const swing = seg.slice(1).reduce((m, s) => m + FX.bell(clamp((t - (s - 0.35)) / 0.65)), 0);
    K.cam(S, FX.poseTrack([[T0, { dist: -120, yaw: 4, pitch: 5 }], [tMiit, { dist: 10, yaw: -2, pitch: 4 }, 'inOutSine'], [t3 - 0.35, { dist: 60, yaw: 3, pitch: 5 }, 'inOutSine'],
      [tPush, { dist: -40, yaw: -3, pitch: 5 }, 'inOutSine'], [t4 - 0.3, { dist: 50, yaw: 2, pitch: 4 }, 'inOutSine'], [tN2, { dist: -20, yaw: -3, pitch: 5 }, 'inOutSine'],
      [t5 - 0.3, { dist: 60, yaw: 3, pitch: 5 }, 'inOutSine'], [tN3, { dist: 20, yaw: -2, pitch: 4 }, 'inOutSine'], [t6 + 0.2, { dist: 40, yaw: 1, pitch: 4 }, 'inOutSine'],
      [tBad, { dist: -60, yaw: -3, pitch: 6 }, 'inOutSine'], [TE, { dist: -20, yaw: 2, pitch: 5 }, 'inOutSine']], t), t, 4404, 0.9);
    S.world.style.transform += ` rotateY(${(-6 * swing).toFixed(2)}deg)`;
    S.bd.update(t, 0);
    const P = pan(t), X = (g, x) => g * GAP - P + x;

    // ===== ① =====
    const v0 = vis(t, 0);
    const hk = spr(t, T0 + 0.05, 2.0, 0.45);
    const hUp = E.inOutCubic(smooth(t2 - 0.2, tMiit, t));
    K.pc(HD, { x: X(0, 0), y: lerp(-120, -450, hUp), z: lerp(-300, 60, Math.min(1, hk)), s: lerp(1.6, 1, Math.min(1, hk)) * lerp(1.25, 0.85, hUp) + 0.08 * FX.pulse(t, tHd, 0.05, 0.3), o: v0 * smooth(T0 - 0.05, T0 + 0.1, t) });
    const mk = sp(t, tMiit - 0.15);
    K.pc(MIIT, { x: X(0, 0), y: -250, z: lerp(-250, 40, mk), s: lerp(1.5, 1, mk), o: v0 * smooth(tMiit - 0.2, tMiit, t) });
    const dk = spr(t, tDate - 0.1, 2.4);
    K.pc(DATE, { x: X(0, 0), y: lerp(-120, -330, Math.min(1, dk)) + (t > tMiit ? 0 : 0), z: 70, rz: -3, s: lerp(1.4, 1, Math.min(1, dk)), o: v0 * smooth(tDate - 0.15, tDate, t) * (1 - 0.0) });
    FX.place(L0.e, { x: X(0, 0), y: 0, z: 5 });
    P0a.draw(smooth(tOps - 0.3, tOps + 0.2, t) * v0); P0b.draw(smooth(tNet - 0.3, tNet + 0.2, t) * v0);
    P0a.p.style.opacity = P0b.p.style.opacity = '' + v0;
    const ok0 = sp(t, tOps - 0.15);
    K.pc(OPS0, { x: X(0, -270), y: 70, z: lerp(-250, 0, ok0), s: 0.75 * (1 + 0.06 * FX.pulse(t, tOps, 0.05, 0.3)), o: v0 * smooth(tOps - 0.25, tOps - 0.05, t) });
    K.pc(OPS0L, { x: X(0, -270), y: 230, z: 30, o: v0 * smooth(tOps - 0.1, tOps + 0.1, t) });
    NETA.forEach((e, i) => { const k = sp(t, tNet - 0.2 + i * 0.1); K.pc(e, { x: X(0, 150 + i * 120), y: 40 + (i === 1 ? -30 : 20) + 6 * Math.sin(t * 2 + i), z: lerp(-250, 0, k), rz: (i - 1) * 6, o: v0 * smooth(tNet - 0.3 + i * 0.1, tNet - 0.05 + i * 0.1, t) }); });
    K.pc(NETL, { x: X(0, 270), y: 230, z: 30, o: v0 * smooth(tNet, tNet + 0.25, t) });
    const rk = spr(t, tRen - 0.15, 2.0, 0.45);
    K.pc(RENEW, { x: X(0, 0), y: 380 - 30, z: lerp(-400, 120, Math.min(1, rk)), s: lerp(2, 1, Math.min(1, rk)) + 0.04 * Math.sin(t * 3) * smooth(tRen, tRen + 0.5, t), o: v0 * smooth(tRen - 0.2, tRen - 0.05, t) });

    // ===== ② =====
    const v1 = vis(t, 1), in1 = seg[1];
    K.pc(H1, { x: X(1, -330), y: -470, z: 60, o: v1 * smooth(t3 - 0.2, t3, t) });
    const o1k = sp(t, in1 + 0.1, 1.8);
    K.pc(OPS1, { x: X(1, -295), y: -230, z: lerp(-300, 0, o1k), s: 1 + 0.06 * FX.pulse(t, tOps1, 0.05, 0.3) + 0.05 * FX.pulse(t, tPush, 0.05, 0.4), o: v1 });
    K.pc(OPS1L, { x: X(1, -295), y: -60, z: 30, o: v1 });
    PL1.forEach((e, i) => {
      const tt = tRec - 0.2 + i * 0.18, k = E.outBack(smooth(tt, tt + 0.45, t));
      const fly = smooth(tPush - 0.1, tPush + 0.5, t);
      K.pc(e, { x: X(1, lerp(-700, -262, k)) + 18 * fly * Math.sin(t * 6 + i), y: 90 + i * 92, z: 40 + i * 4, rz: lerp(-25, (i - 1) * 2, k), s: 0.92, o: v1 * smooth(tt - 0.05, tt + 0.1, t) });
    });
    K.pc(RECL, { x: X(1, -280), y: 360, z: 40, o: v1 * smooth(tRec + 0.3, tRec + 0.55, t) });
    // 扫描波：从运营商向右的弧
    FX.place(L1.e, { x: X(1, 0), y: 0, z: 10 });
    const cx = -180, cy = -150;
    WAVES.forEach((W, i) => {
      const u = ((t - tPush + 0.3) * 0.75 + i / WAVES.length) % 1, on = t > tPush - 0.3 ? 1 : 0, R = lerp(80, 560, u);
      const a0 = -1.0, a1 = 1.05;
      const d = `M ${(cx + R * Math.cos(a0)).toFixed(1)} ${(cy + R * Math.sin(a0)).toFixed(1)} A ${R.toFixed(1)} ${R.toFixed(1)} 0 0 1 ${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)}`;
      W.p.setAttribute('d', d); W.p.style.opacity = (v1 * on * smooth(0, 0.1, u) * (1 - u) * smooth(tPush - 0.3, tPush, t) * 0.9).toFixed(3);
    });
    const pk = spr(t, tPush - 0.1, 2.4);
    K.pc(PUSH, { x: X(1, -40), y: -400, z: lerp(-150, 90, Math.min(1, pk)), s: lerp(1.5, 1, Math.min(1, pk)), rz: -4, o: v1 * smooth(tPush - 0.15, tPush, t) });
    APP1.forEach((e, i) => {
      const y = -330 + i * 180, k = sp(t, in1 + 0.25 + i * 0.12);
      const un = smooth(tUn[i], tUn[i] + 0.25, t), hit = FX.pulse(t, tUn[i], 0.05, 0.3);
      K.pc(e, { x: X(1, 120), y, z: lerp(-300, 0, k) + 40 * hit, s: 1 + 0.08 * hit, o: v1 * smooth(in1 + 0.1 + i * 0.12, in1 + 0.35 + i * 0.12, t) });
      const L = LK1[i];
      L.style.setProperty('--c', un > 0.5 ? C.green : C.yellow);
      L.sh.style.transform = `translateY(${(-18 * un).toFixed(1)}px) rotate(${(-28 * un).toFixed(1)}deg)`;
      K.pc(L, { x: X(1, 270), y: y + 4, z: 20 + 30 * hit, s: 0.9, o: v1 * smooth(in1 + 0.3 + i * 0.12, in1 + 0.5 + i * 0.12, t) });
      const ok = sp(t, tUn[i] + 0.05, 2.6);
      K.pc(OK1[i], { x: X(1, 415), y, z: lerp(-100, 60, ok), s: lerp(1.6, 1, ok), o: v1 * smooth(tUn[i], tUn[i] + 0.12, t) });
    });

    // ===== ③ =====
    const v2 = vis(t, 2), in2 = seg[2];
    const h2k = sp(t, in2 + 0.15);
    K.pc(H2, { x: X(2, 0), y: -420, z: lerp(-200, 60, h2k), o: v2 * smooth(in2, in2 + 0.3, t) });
    const s1k = sp(t, in2 + 0.45, 1.9), s2k = sp(t, in2 + 0.95, 1.9);
    const c1 = E.outCubic(smooth(tN1 - 0.25, tN1 + 0.6, t)), c2 = E.outCubic(smooth(tN2v - 0.4, tN2v + 0.25, t));
    txt(V1, t < tN1 - 0.25 ? '<em>超</em>?<small>亿个</small>' : `<em>超</em>${(2.5 * c1).toFixed(1)}<small>亿个</small>`);
    txt(V2, t < tN2v - 0.4 ? '<em>超</em>?<small>亿次</small>' : `<em>超</em>${Math.round(10 * c2)}<small>亿次</small>`);
    K.pc(ST1, { x: X(2, 0), y: -160, z: lerp(-300, 0, s1k) + 40 * FX.pulse(t, tN1 + 0.6, 0.05, 0.3), rx: lerp(25, 0, s1k), o: v2 * smooth(in2 + 0.4, in2 + 0.7, t) });
    K.pc(ST2, { x: X(2, 0), y: 130, z: lerp(-300, 0, s2k) + 40 * FX.pulse(t, tN2v + 0.25, 0.05, 0.3), rx: lerp(25, 0, s2k), o: v2 * smooth(in2 + 0.9, in2 + 1.2, t) });
    PL2.forEach((p, i) => { const u = ((t - tN1) * 0.35 + i / PL2.length) % 1; FX.place(p, { x: lerp(-260, 420, u) - 140, y: 112, z: 0, s: 0.62, o: smooth(tN1 - 0.3, tN1, t) * smooth(0, 0.12, u) * (1 - smooth(0.3, 0.45, u)) }); });
    TK2.forEach((e, i) => { const tt = tN2v + i * 0.12; FX.place(e, { s: E.outBack(smooth(tt, tt + 0.3, t)), o: smooth(tt, tt + 0.1, t) }); });
    K.pc(SRC2, { x: X(2, 0), y: 330, z: 40, o: v2 * smooth(tN1 - 0.2, tN1 + 0.1, t) });

    // ===== ④ =====
    const v3 = vis(t, 3), in3 = seg[3];
    const z6 = smooth(tCold - 0.4, tBig, t);           // 后拉
    const left = E.inOutCubic(smooth(t6 - 0.4, t6 + 0.4, t));
    const pk3 = sp(t, in3 + 0.2, 1.8);
    K.pc(NEW, { x: X(3, -400 - 300 * left), y: 190, z: lerp(-200, 0, pk3), o: v3 * (1 - left) });
    const tapP = FX.pulse(t, tTap + 0.15, 0.05, 0.3);
    BTN.style.background = t > tTap + 0.15 ? '#3ef08a' : '#2a8a55';
    K.pc(PH, { x: X(3, -330 - 300 * left), y: -170, z: lerp(-250, 20, pk3) + 30 * tapP, rz: -6, s: 1 + 0.05 * tapP, o: v3 * (1 - left) });
    const fg = smooth(tTap - 0.5, tTap + 0.1, t);
    K.pc(FG, { x: X(3, lerp(-150, -330, fg) - 300 * left), y: lerp(40, -170, fg), z: 90, s: 1 - 0.25 * tapP, o: v3 * smooth(tTap - 0.6, tTap - 0.3, t) * (1 - smooth(tTap + 0.5, tTap + 0.8, t)) });
    const lit = Math.round(NAPP * E.outCubic(smooth(tTap + 0.2, tN3 + 0.6, t)));
    const wave = smooth(tTap + 0.1, tTap + 0.4, t);
    drawWall(t, lit, z6, smooth(tCold - 0.3, tBig + 0.4, t), wave);
    const ck = sp(t, in3 + 0.3, 1.8);
    const cvx = lerp(130, 0, left), cvs = lerp(0.62, 1.0, left);
    K.pc(CVE, { x: X(3, cvx), y: lerp(-150, -170, left), z: lerp(-250, 0, ck), s: cvs, o: v3 * smooth(in3 + 0.1, in3 + 0.4, t) });
    const qk = spr(t, tQ - 0.1, 2.4);
    K.pc(Q, { x: X(3, 130), y: -460, z: lerp(-150, 80, Math.min(1, qk)), s: lerp(1.4, 1, Math.min(1, qk)), o: v3 * smooth(tQ - 0.15, tQ, t) * (1 - smooth(tCold - 0.3, tCold, t)) });
    const nk = spr(t, tN3 - 0.15, 2.2, 0.45), n = lit;
    txt(N258, `${n} 款`);
    const nd = smooth(tCold - 0.4, tCold, t);
    K.pc(N258, { x: X(3, lerp(-20, -200, nd)), y: lerp(170, -500, nd), z: lerp(-200, 120, Math.min(1, nk)), s: lerp(1.6, 1, Math.min(1, nk)) * lerp(1, 0.7, nd), o: v3 * smooth(tTap + 0.1, tTap + 0.3, t) });
    K.pc(N258S, { x: X(3, lerp(330, 150, nd)), y: lerp(175, -500, nd), z: 100, s: lerp(1, 0.85, nd), o: v3 * smooth(tApp - 0.15, tApp, t) });
    K.pc(SRC3, { x: X(3, 0), y: lerp(330, 340, nd), z: 40, o: v3 * smooth(tN3 - 0.2, tN3 + 0.1, t) * (1 - smooth(tBad - 0.3, tBad, t)) });
    const cdk = spr(t, tCold - 0.1, 2.2);
    K.pc(COLD, { x: X(3, 0), y: -400, z: lerp(-150, 140, Math.min(1, cdk)), s: lerp(1.5, 1, Math.min(1, cdk)) * (1 + 0.04 * FX.pulse(t, tBig, 0.05, 0.3)), o: v3 * smooth(tCold - 0.15, tCold, t) * (1 - 0.0) });
    const bk = spr(t, tBad - 0.12, 2.2, 0.42);
    K.pc(BAD, { x: X(3, 0), y: 250, z: lerp(-300, 160, Math.min(1, bk)), s: lerp(2.2, 1, Math.min(1, bk)), rz: -4, o: v3 * smooth(tBad - 0.15, tBad, t) });
  };
});
