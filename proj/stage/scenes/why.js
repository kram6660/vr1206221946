// why（s1_01–s1_07）：四段横移换镜。
// ① 为什么：黄色号码牌钥匙「138 **** 8899」居中，粉色「为什么？」弹入；「以前」时灰紫半透明剪影浮现在牌后，「前任机主」标签。
// ② 号码池：11 个格子「138****8899」逐格亮起 +「11位」；下方大圆池（11 位格纹水），顶上红色盖「总量有上限」；
//    「利用率」时橙色虚线水位线「利用率 >50%」，「紧张」时橙章「资源紧张」；s1_04 水位冲过线，红卡「已超一半」。
// ③ 冷冻再放：前任机主（盖红「注销」）→号码牌沿虚线飞到橙色「运营商」营业厅前，被冰块包住，「冷冻期」+「最短90天」+ 冷冻进度条走完，
//    冰碎，号码牌飞向右侧青色「新号主」；s1_06 粉色大卡「二次放号」。
// ④ 一墙吉利号（8888/6666/1688/9999/5200/1314），「好记」「寓意好」标签，每块逐个盖紫章「被用过」，落版「往往都被人用过」。
// 全程右下出处角标「新华社 · 2026-04-09」（自 s1_03 起）。
K.def('why', { acc: K.C.yellow, acc2: K.C.purple, bg: '#06060e' }, (S, K) => {
  const { C, a, b, w, lerp, smooth, E, springIn, el, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 1101, { floorY: 640 });
  el('style', null, document.head, `
.wy-pl{position:absolute;display:flex;align-items:center;gap:calc(var(--fs)*.35);padding:calc(var(--fs)*.28) calc(var(--fs)*.45) calc(var(--fs)*.28) calc(var(--fs)*.4);border-radius:calc(var(--fs)*.36);
 background:linear-gradient(180deg,#1c1a04,#0b0a02);border:calc(var(--fs)*.08) solid #e4dd0e;box-shadow:0 0 calc(var(--fs)*.5) rgba(228,221,14,.45),inset 0 0 calc(var(--fs)*.3) rgba(228,221,14,.15);white-space:nowrap;transform-style:flat}
.wy-pl .ho{width:calc(var(--fs)*.42);height:calc(var(--fs)*.42);border-radius:50%;border:calc(var(--fs)*.08) solid #e4dd0e;box-sizing:border-box;flex:none;background:#05050a}
.wy-pl span{font:900 var(--fs)/1.15 ${MONO};color:#f3ec3a;text-shadow:0 0 calc(var(--fs)*.18) rgba(228,221,14,.75);letter-spacing:1px}
.wy-pl svg{position:absolute;top:50%;right:calc(var(--fs)*-1.55);width:calc(var(--fs)*1.6);height:calc(var(--fs)*.8);transform:translateY(-50%);overflow:visible;filter:drop-shadow(0 0 8px rgba(228,221,14,.6))}
.wy-ice{position:absolute;border-radius:30px;border:5px solid #9fe3ff;background:linear-gradient(135deg,rgba(160,225,255,.30),rgba(80,160,220,.16) 40%,rgba(170,230,255,.28) 60%,rgba(60,130,200,.14));
 box-shadow:0 0 34px rgba(120,210,255,.55),inset 0 0 30px rgba(190,240,255,.35);transform-style:flat;overflow:hidden}
.wy-ice i{position:absolute;width:12px;border-radius:6px;background:rgba(220,248,255,.5);transform:rotate(30deg)}
.wy-op{position:absolute;width:340px;height:250px;transform-style:flat}
.wy-op .rf{position:absolute;left:-10px;top:0;width:360px;height:70px;background:#e6a047;clip-path:polygon(8% 100%,50% 0,92% 100%);filter:drop-shadow(0 0 10px rgba(230,160,71,.7))}
.wy-op .bx{position:absolute;left:20px;top:70px;width:300px;height:180px;border-radius:10px;border:6px solid #e6a047;background:linear-gradient(180deg,#22160a,#0e0904);box-shadow:0 0 30px rgba(230,160,71,.45);box-sizing:border-box}
.wy-op .tx{position:absolute;left:0;right:0;top:18px;text-align:center;font:900 52px/1.2 ${CJK};color:#ffb760;text-shadow:0 0 12px rgba(230,160,71,.7)}
.wy-op .dr{position:absolute;left:115px;bottom:0;width:58px;height:62px;border:5px solid #e6a047;border-bottom:0;border-radius:8px 8px 0 0;box-sizing:border-box}
.wy-op .wn{position:absolute;bottom:14px;width:56px;height:40px;border:4px solid rgba(230,160,71,.7);border-radius:6px;background:rgba(230,160,71,.15);box-sizing:border-box}
.wy-op .an{position:absolute;left:300px;top:-70px;width:10px;height:110px;border-radius:5px;background:#e6a047}
.wy-op .wv{position:absolute;border:6px solid #e6a047;border-color:#e6a047 #e6a047 transparent transparent;border-radius:50%;transform:rotate(-45deg);box-sizing:border-box}
.wy-cell{position:absolute;width:70px;height:92px;border-radius:14px;border:4px solid #3a4152;background:rgba(6,7,12,.94);font:900 54px/84px ${MONO};color:#5a6372;text-align:center;box-sizing:border-box;transform-style:flat}
.wy-cell.on{border-color:#e4dd0e;color:#f3ec3a;box-shadow:0 0 16px rgba(228,221,14,.5);text-shadow:0 0 10px rgba(228,221,14,.6)}
.wy-pool{position:absolute;width:600px;height:600px;border-radius:50%;border:7px solid #4fc3f7;background:rgba(5,10,20,.92);overflow:hidden;box-sizing:border-box;
 box-shadow:0 0 40px rgba(79,195,247,.45),inset 0 0 50px rgba(0,0,0,.8);transform-style:flat}
.wy-pool .gd{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(79,195,247,.13) 0 3px,transparent 3px 46px),repeating-linear-gradient(0deg,rgba(79,195,247,.13) 0 3px,transparent 3px 46px)}
.wy-pool .wt{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(5,20,40,.5) 0 4px,transparent 4px 46px),repeating-linear-gradient(0deg,rgba(5,20,40,.5) 0 4px,transparent 4px 46px),linear-gradient(180deg,#2a8fc4,#123c66)}
.wy-pool .hl{position:absolute;left:-20px;right:-20px;top:50%;height:0;border-top:7px dashed #ff9a3d;filter:drop-shadow(0 0 8px #e6a047)}
.wy-lid{position:absolute;width:520px;height:22px;border-radius:11px;background:#ff3b5c;box-shadow:0 0 22px rgba(255,59,92,.8);transform-style:flat}
.wy-bar{position:absolute;width:340px;height:30px;border-radius:15px;border:4px solid #9fe3ff;background:rgba(4,10,18,.94);overflow:hidden;box-sizing:border-box;transform-style:flat}
.wy-bar b{position:absolute;left:0;top:0;bottom:0;border-radius:12px;background:linear-gradient(90deg,#4fc3f7,#9fe3ff)}
.wy-stp{position:absolute;padding:6px 20px;border-radius:12px;border:5px solid var(--c);color:var(--c);background:rgba(8,4,14,.9);font:900 40px/1.15 ${CJK};white-space:nowrap;transform-style:flat;box-shadow:0 0 16px color-mix(in srgb,var(--c) 50%,transparent)}
.wy-q{position:absolute;font:900 120px/1 ${CJK};color:#37cfd5;text-shadow:0 0 18px rgba(55,207,213,.7);transform-style:flat}
`);
  const BLADE = `<svg viewBox="0 0 160 80"><path d="M0 26 H150 Q160 26 160 36 V44 Q160 54 150 54 H132 L124 70 L116 54 H100 L92 74 L84 54 H66 L58 68 L50 54 H0 Z" fill="#e4dd0e"/><path d="M8 38 H140" stroke="#6b6604" stroke-width="5" stroke-linecap="round"/></svg>`;
  const plate = (p, txt, fs) => { const e = el('div', 'wy-pl', p, `<div class="ho"></div><span>${txt}</span>${BLADE}`); e.style.setProperty('--fs', fs + 'px'); return e; };
  const stp = (p, c, txt) => { const e = el('div', 'wy-stp', p, txt); e.style.setProperty('--c', c); return e; };
  const ghost = (p) => { const g = K.person(p, C.purple); return g; };

  // ---------- 常驻出处
  const SRC = K.src(S.hudw, '新华社 · 2026-04-09');

  // ---------- ① 为什么
  const WHY = K.bigc(S.world, C.pink, '为什么？'); WHY.style.fontSize = '96px';
  const GA = ghost(S.world);
  const GAL = K.lb(S.world, C.purple, '前任机主'); GAL.style.fontSize = '44px';
  const PA = plate(S.world, '138 **** 8899', 70);
  const QA = el('div', 'wy-q', S.world, '?');
  const WAS = stp(S.world, C.purple, '以前有主人');

  // ---------- ② 号码池
  const DIG = '138****8899'.split('');
  const CELLS = DIG.map((d) => el('div', 'wy-cell', S.world, d));
  const T11 = K.lb(S.world, C.yellow, '11 位'); T11.style.fontSize = '42px';
  const POOL = el('div', 'wy-pool', S.world, '<div class="gd"></div><div class="wt"></div><div class="hl"></div>');
  const WT = POOL.querySelector('.wt'), HL = POOL.querySelector('.hl');
  const POOLL = K.lb(S.world, C.sky, '号码池');
  const LID = el('div', 'wy-lid', S.world);
  const LIDL = K.lb(S.world, C.red, '总量有上限'); LIDL.style.fontSize = '44px';
  const HALF = K.lb(S.world, C.orange, '利用率 >50%'); HALF.style.fontSize = '44px';
  const TENSE = stp(S.world, C.orange, '资源紧张'); TENSE.style.fontSize = '48px';
  const OVER = K.bigc(S.world, C.red, '已超一半'); OVER.style.fontSize = '84px';
  const NOW = K.lb(S.world, C.white, '现在');

  // ---------- ③ 冷冻再放
  const OP = el('div', 'wy-op', S.world, `<div class="an"></div><div class="wv" style="left:262px;top:-104px;width:86px;height:86px"></div><div class="wv" style="left:242px;top:-124px;width:126px;height:126px;opacity:.6"></div>
    <div class="rf"></div><div class="bx"><div class="tx">运营商</div><div class="wn" style="left:22px"></div><div class="wn" style="right:22px"></div><div class="dr"></div></div>`);
  const WVS = [...OP.querySelectorAll('.wv')];
  const GC = ghost(S.world);
  const GCL = K.lb(S.world, C.purple, '前任机主');
  const DEAD = stp(S.world, C.red, '注销');
  const NEW = K.person(S.world, C.cyan, null, true);
  const NEWL = K.lb(S.world, C.cyan, '新号主');
  const PC = plate(S.world, '138 **** 8899', 54);
  const ICE = el('div', 'wy-ice', S.world, '<i style="left:40px;top:-20px;height:160px"></i><i style="left:120px;top:-30px;height:180px;width:6px"></i><i style="left:430px;top:-10px;height:150px"></i><i style="left:560px;top:20px;height:110px;width:6px"></i>');
  const ICEL = K.lb(S.world, C.sky, '冷冻期'); ICEL.style.fontSize = '40px';
  const MIN90 = K.bigc(S.world, C.sky, '最短90天'); MIN90.style.fontSize = '58px'; MIN90.style.padding = '8px 26px';
  const BAR = el('div', 'wy-bar', S.world, '<b></b>'); const BARF = BAR.firstChild;
  const REL = K.lb(S.world, C.green, '重新放出'); REL.style.fontSize = '40px';
  const LC = K.lines(S.world, 1200, 800);
  const P1 = K.path(LC, 'M -350 -10 C -330 -170, -170 -210, -60 -190', C.purple, 6, '16 14');
  const P2 = K.path(LC, 'M 60 -190 C 170 -210, 330 -170, 350 -10', C.cyan, 6, '16 14');
  const SEC = K.bigc(S.world, C.pink, '二次放号'); SEC.style.fontSize = '84px';

  // ---------- ④ 吉利号墙
  const NUMS = ['138 **** 8888', '139 **** 6666', '186 **** 1688', '135 **** 9999', '158 **** 5200', '177 **** 1314'];
  const PD = NUMS.map((s) => plate(S.world, s, 38));
  const STD = NUMS.map(() => stp(S.world, C.purple, '被用过'));
  const HA = K.lb(S.world, C.yellow, '好记'); HA.style.fontSize = '50px';
  const HB = K.lb(S.world, C.green, '寓意好'); HB.style.fontSize = '50px';
  const FIN = K.bigc(S.world, C.purple, '往往都被人用过'); FIN.style.fontSize = '64px';

  // ---------- 时间
  const T0 = a('s1_01') - 0.35, TE = a('s2_01') - 0.35;
  const t1 = a('s1_01'), tWhy = w('s1_01', '为什么'), tPrev = w('s1_01', '以前'), tOwn = w('s1_01', '主人');
  const t2 = a('s1_02'), t11 = w('s1_02', '11位'), tTot = w('s1_02', '总量'), tCap = w('s1_02', '上限');
  const t3 = a('s1_03'), tUse = w('s1_03', '利用率'), tHalf = w('s1_03', '一半'), tTen = w('s1_03', '紧张');
  const t4 = a('s1_04'), tOv = w('s1_04', '超过');
  const t5 = a('s1_05'), tDead = w('s1_05', '注销'), tOp = w('s1_05', '运营商'), tFrz = w('s1_05', '冷冻'), tMin = w('s1_05', '最短'), tRel = w('s1_05', '重新');
  const t6 = a('s1_06'), tSec = w('s1_06', '二次') - 0.1;
  const t7 = a('s1_07'), tEz = w('s1_07', '好记'), tGood = w('s1_07', '寓意'), tOft = w('s1_07', '往往'), tUsed = w('s1_07', '用过');
  K.HITS.push([tOwn, 0.25], [tCap, 0.25], [tOv, 0.45], [tFrz + 0.2, 0.25], [tSec, 0.5], [tUsed, 0.3]);
  const GAP = 1300;
  const seg = [T0, t2 - 0.35, t5 - 0.35, t7 - 0.3];
  const pan = (t) => { let p = 0; for (let i = 1; i < seg.length; i++) p += E.inOutCubic(smooth(seg[i] - 0.35, seg[i] + 0.3, t)); return p * GAP; };
  const vis = (t, g) => { const d = Math.abs(g * GAP - pan(t)); return 1 - smooth(500, 1100, d); };
  const sp = (t, t0, f = 2.2, d = 0.55) => Math.min(1, springIn(t, t0, { freq: f, damp: d }));
  const spr = (t, t0, f = 2.2, d = 0.5) => springIn(t, t0, { freq: f, damp: d });
  const prog2 = (t, a0, b0) => clamp((t - a0) / (b0 - a0), 0, 1);
  const PLx0 = -340, PLy0 = -10, FZx = 0, FZy = -150, PLx1 = 340, PLy1 = -10;

  S.update = (t) => {
    const swing = seg.slice(1).reduce((m, s) => m + FX.bell(prog2(t, s - 0.35, s + 0.3)), 0);
    K.cam(S, FX.poseTrack([[T0, { dist: -80, yaw: 4, pitch: 5 }], [tOwn + 0.3, { dist: 30, yaw: -3, pitch: 4 }, 'inOutSine'],
      [t2 + 0.2, { dist: -60, yaw: 3, pitch: 6 }, 'inOutSine'], [tTen, { dist: 10, yaw: -2, pitch: 5 }, 'inOutSine'], [tOv + 0.4, { dist: 35, yaw: 2, pitch: 4 }, 'inOutSine'],
      [t5 + 0.2, { dist: -70, yaw: -3, pitch: 5 }, 'inOutSine'], [tMin, { dist: 0, yaw: 3, pitch: 5 }, 'inOutSine'], [tSec + 0.3, { dist: 20, yaw: -2, pitch: 4 }, 'inOutSine'],
      [t7 + 0.3, { dist: -60, yaw: 3, pitch: 5 }, 'inOutSine'], [TE, { dist: 30, yaw: -3, pitch: 5 }, 'inOutSine']], t), t, 1101, 0.9);
    S.world.style.transform += ` rotateY(${(-6 * swing).toFixed(2)}deg)`;
    S.bd.update(t, 0);
    const P = pan(t), X = (g, x) => g * GAP - P + x;
    K.pc(SRC, { x: 0, y: 376, z: 30, o: smooth(t3 - 0.3, t3, t) });

    // ---- ① 为什么
    const v0 = vis(t, 0);
    const pk = sp(t, T0 - 0.25, 1.8);
    K.pc(PA, { x: X(0, -40), y: -140 + 8 * Math.sin(t * 2), z: lerp(-300, 40, pk) + 30 * FX.pulse(t, tOwn, 0.05, 0.3), rx: lerp(30, 0, pk), ry: 6 * Math.sin(t * 1.3), o: v0 });
    const wk = spr(t, tWhy - 0.1, 2.4, 0.45);
    K.pc(WHY, { x: X(0, 0), y: -430, z: lerp(-200, 80, Math.min(1, wk)), s: lerp(1.6, 1, Math.min(1, wk)), rz: -3, o: v0 * smooth(tWhy - 0.15, tWhy, t) });
    K.pc(QA, { x: X(0, 380), y: -440, z: 40, rz: 12 + 6 * Math.sin(t * 3), s: 1 + 0.08 * Math.sin(t * 5), o: v0 * smooth(tWhy, tWhy + 0.2, t) });
    const gk = smooth(tPrev - 0.3, tPrev + 0.4, t);
    K.pc(GA, { x: X(0, -40) + 6 * Math.sin(t * 1.7), y: lerp(160, 110, gk) + 8 * Math.sin(t * 2.2), z: -60, s: 1.55, o: v0 * 0.55 * gk });
    const lk = spr(t, tOwn - 0.15, 2.4);
    K.pc(GAL, { x: X(0, -40), y: 300, z: 60, s: lerp(1.4, 1, Math.min(1, lk)), o: v0 * smooth(tOwn - 0.2, tOwn - 0.05, t) });
    const ok = spr(t, tPrev, 2.4, 0.45);
    K.pc(WAS, { x: X(0, 260), y: 30, z: 100, rz: -8, s: lerp(1.8, 1, Math.min(1, ok)), o: v0 * smooth(tPrev - 0.05, tPrev + 0.1, t) });

    // ---- ② 号码池
    const v1 = vis(t, 1), in1 = seg[1];
    CELLS.forEach((c, i) => {
      const ti = in1 + 0.15 + i * 0.07, k = sp(t, ti, 2.4);
      c.classList.toggle('on', t > ti + 0.1);
      K.pc(c, { x: X(1, (i - 5) * 78), y: -440 + 14 * FX.pulse(t, t11 + i * 0.03, 0.04, 0.2), z: lerp(-250, 0, k), rx: lerp(60, 0, k), o: v1 * smooth(ti - 0.1, ti + 0.05, t) * lerp(1, 0.7, smooth(tTot, tTot + 0.4, t)) });
    });
    const tk = spr(t, t11 - 0.1, 2.4);
    K.pc(T11, { x: X(1, 0), y: -540, z: 60, s: lerp(1.6, 1, Math.min(1, tk)), o: v1 * smooth(t11 - 0.15, t11, t) });
    const pok = sp(t, t2 - 0.1, 1.6);
    K.pc(POOL, { x: X(1, 0), y: 10, z: lerp(-400, 0, pok), rx: lerp(40, 0, pok), s: 1 + 0.04 * FX.pulse(t, tTot, 0.05, 0.3), o: v1 * (0.4 * smooth(t2 - 0.2, t2 + 0.2, t) + 0.6 * smooth(tTot - 0.3, tTot, t)) });
    K.pc(POOLL, { x: X(1, -320), y: 240, z: 40, rz: -6, o: v1 * smooth(tTot, tTot + 0.3, t) });
    const ldk = E.outBack(smooth(tCap - 0.25, tCap + 0.15, t));
    K.pc(LID, { x: X(1, 0), y: lerp(-500, -292, ldk), z: 20, o: v1 * smooth(tCap - 0.3, tCap - 0.15, t) });
    K.pc(LIDL, { x: X(1, 0), y: lerp(-500, -292, ldk) - 4, z: 50, o: v1 * smooth(tCap - 0.2, tCap, t) });
    // water level 0..1 of pool height
    const lv = 0.38 * E.outCubic(smooth(tTot, tCap + 0.8, t)) + 0.08 * smooth(tUse, tHalf, t) + 0.17 * E.outBack(smooth(tOv - 0.2, tOv + 0.5, t));
    const pts = []; for (let i = 0; i <= 24; i++) { const xx = i / 24 * 100; const yy = (1 - lv) * 100 + 1.6 * Math.sin(t * 3 + i * 0.7) * (lv > 0.01 ? 1 : 0); pts.push(`${xx.toFixed(1)}% ${yy.toFixed(2)}%`); }
    WT.style.clipPath = `polygon(${pts.join(',')},100% 100%,0% 100%)`;
    const hlk = smooth(tUse - 0.2, tUse + 0.3, t);
    HL.style.opacity = hlk.toFixed(3); HL.style.clipPath = `inset(-20px ${(100 - 100 * hlk).toFixed(1)}% -20px 0)`;
    const hk = spr(t, tUse, 2.4);
    K.pc(HALF, { x: X(1, 0), y: 10, z: 70, s: lerp(1.5, 1, Math.min(1, hk)) + 0.05 * FX.pulse(t, tOv, 0.05, 0.3), o: v1 * smooth(tUse - 0.05, tUse + 0.1, t) });
    const tnk = spr(t, tTen - 0.1, 2.6, 0.45);
    K.pc(TENSE, { x: X(1, 300), y: -230, z: 110, rz: 10, s: lerp(2, 1, Math.min(1, tnk)), o: v1 * smooth(tTen - 0.15, tTen, t) });
    K.pc(NOW, { x: X(1, -310), y: -220, z: 80, rz: -6, o: v1 * smooth(t4 - 0.2, t4, t) });
    const ovk = spr(t, tOv - 0.05, 2.2, 0.45);
    K.pc(OVER, { x: X(1, 0), y: 175, z: lerp(-300, 140, Math.min(1, ovk)), s: lerp(2, 1, Math.min(1, ovk)), rz: -3, o: v1 * smooth(tOv - 0.1, tOv + 0.05, t) });

    // ---- ③ 冷冻 → 放出
    const v2 = vis(t, 2), in2 = seg[2];
    const ok2 = sp(t, tOp - 0.3, 1.8);
    K.pc(OP, { x: X(2, 0), y: -370, z: lerp(-400, 0, ok2), s: 1 + 0.05 * FX.pulse(t, tOp, 0.05, 0.3), o: v2 * smooth(tOp - 0.45, tOp - 0.15, t) });
    WVS.forEach((e, i) => { e.style.opacity = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 6 - i * 1.4))).toFixed(2); });
    const deadK = smooth(tDead, tDead + 0.5, t);
    K.pc(GC, { x: X(2, PLx0), y: 100 + 6 * Math.sin(t * 2), z: 0, s: 1.2, o: v2 * lerp(0.6, 0.35, deadK) });
    K.pc(GCL, { x: X(2, PLx0), y: 262, z: 30, o: v2 * lerp(1, 0.7, deadK) });
    const dk = spr(t, tDead - 0.1, 2.6, 0.45);
    K.pc(DEAD, { x: X(2, PLx0 - 10), y: 90, z: 120, rz: -12, s: lerp(2, 1, Math.min(1, dk)), o: v2 * smooth(tDead - 0.15, tDead, t) });
    const nk = sp(t, tRel - 0.35, 2);
    K.pc(NEW, { x: X(2, PLx1), y: 100 + 6 * Math.sin(t * 2 + 1), z: lerp(-300, 0, nk), s: 1.2, o: v2 * smooth(tRel - 0.5, tRel - 0.2, t) });
    K.pc(NEWL, { x: X(2, PLx1), y: 262, z: 30, o: v2 * smooth(tRel - 0.2, tRel, t) });
    // plate path
    FX.place(LC.e, { x: X(2, 0), y: 0, z: 5 });
    P1.draw(smooth(tDead + 0.1, tFrz - 0.1, t) * v2); P1.p.style.opacity = (v2 * smooth(tDead, tDead + 0.1, t)).toFixed(3);
    P2.draw(smooth(tRel - 0.1, tRel + 0.5, t) * v2); P2.p.style.opacity = (v2 * smooth(tRel - 0.1, tRel, t)).toFixed(3);
    const m1 = E.inOutCubic(smooth(tOp - 0.2, tFrz - 0.05, t)), m2 = E.inOutCubic(smooth(tRel, tRel + 0.6, t));
    const arc = (u) => -150 * Math.sin(Math.PI * u);
    let px = lerp(PLx0 + 90, FZx, m1), py = lerp(PLy0 - 60, FZy, m1) + arc(m1) * 0.4;
    px = lerp(px, PLx1 - 110, m2); py = lerp(py, PLy1 - 60, m2) + arc(m2) * 0.4;
    const plS = lerp(0.68, 1, m1) * lerp(1, 0.68, m2);
    const shiver = smooth(tFrz, tFrz + 0.2, t) * (1 - smooth(tRel - 0.1, tRel, t));
    K.pc(PC, { x: X(2, px) + 3 * shiver * Math.sin(t * 40), y: py, z: 60, s: plS, rz: lerp(-8, 0, m1) + lerp(0, 8, m2), o: v2 });
    const iceIn = E.outBack(smooth(tFrz - 0.1, tFrz + 0.3, t)), iceOut = smooth(tRel - 0.15, tRel + 0.25, t);
    ICE.style.width = '640px'; ICE.style.height = '150px';
    K.pc(ICE, { x: X(2, FZx + 30), y: FZy, z: 90, s: lerp(1.4, 1, iceIn) * lerp(1, 1.35, iceOut), o: v2 * smooth(tFrz - 0.1, tFrz + 0.15, t) * (1 - iceOut) * 0.95 });
    K.pc(ICEL, { x: X(2, -240), y: FZy - 100, z: 110, rz: -5, o: v2 * smooth(tFrz, tFrz + 0.2, t) * (1 - iceOut) });
    const mk = spr(t, tMin - 0.1, 2.4, 0.45);
    K.pc(MIN90, { x: X(2, 0), y: -40, z: lerp(-200, 100, Math.min(1, mk)), s: lerp(1.7, 1, Math.min(1, mk)), o: v2 * smooth(tMin - 0.15, tMin, t) * (1 - smooth(tSec - 0.4, tSec - 0.15, t)) });
    const drain = 1 - smooth(tMin, tRel - 0.1, t);
    BARF.style.width = (100 * drain).toFixed(1) + '%';
    K.pc(BAR, { x: X(2, 0), y: 50, z: 60, o: v2 * smooth(tMin, tMin + 0.2, t) * (1 - smooth(tRel + 0.1, tRel + 0.4, t)) });
    const rk = spr(t, tRel, 2.4);
    K.pc(REL, { x: X(2, 170), y: -250, z: 120, rz: 6, s: lerp(1.6, 1, Math.min(1, rk)), o: v2 * smooth(tRel - 0.05, tRel + 0.1, t) * (1 - smooth(tSec - 0.3, tSec, t)) });
    const sk = spr(t, tSec, 2.2, 0.45);
    K.pc(SEC, { x: X(2, 0), y: 90, z: lerp(-400, 160, Math.min(1, sk)), s: lerp(2.2, 1, Math.min(1, sk)) + 0.03 * Math.sin(t * 4) * smooth(tSec, tSec + 0.5, t), rz: -3, o: v2 * smooth(tSec - 0.12, tSec, t) });

    // ---- ④ 吉利号墙
    const v3 = vis(t, 3), in3 = seg[3];
    const hak = spr(t, tEz - 0.1, 2.4), hbk = spr(t, tGood - 0.1, 2.4);
    K.pc(HA, { x: X(3, -150), y: -440, z: 80, s: lerp(1.6, 1, Math.min(1, hak)), rz: -4, o: v3 * smooth(tEz - 0.15, tEz, t) });
    K.pc(HB, { x: X(3, 150), y: -440, z: 80, s: lerp(1.6, 1, Math.min(1, hbk)), rz: 4, o: v3 * smooth(tGood - 0.15, tGood, t) });
    PD.forEach((e, i) => {
      const c = i % 2, r = Math.floor(i / 2), ti = in3 + 0.15 + i * 0.1, k = sp(t, ti, 2.2);
      const used = smooth(tOft + i * 0.12, tOft + i * 0.12 + 0.2, t);
      K.pc(e, { x: X(3, (c ? 232 : -258)), y: -280 + r * 165 + 6 * Math.sin(t * 2 + i), z: lerp(-300, 0, k), rx: lerp(40, 0, k), o: v3 * smooth(ti - 0.1, ti + 0.1, t) * lerp(1, 0.6, used) });
      const st = tOft - 0.1 + i * 0.12, sk2 = spr(t, st, 2.6, 0.45);
      K.pc(STD[i], { x: X(3, (c ? 232 : -258) - 60), y: -280 + r * 165 + 6, z: 120, rz: -10 + (i % 3) * 5, s: lerp(1.5, 0.9, Math.min(1, sk2)), o: v3 * smooth(st - 0.05, st + 0.08, t) });
    });
    const fk = spr(t, tUsed - 0.2, 2.2, 0.5);
    K.pc(FIN, { x: X(3, 0), y: 205, z: lerp(-300, 120, Math.min(1, fk)), s: lerp(1.8, 1, Math.min(1, fk)), o: v3 * smooth(tUsed - 0.3, tUsed - 0.1, t) });
  };
});
