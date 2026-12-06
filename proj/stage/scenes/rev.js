// rev（s3_08–s3_11）：反过来，新号主也受罪。两段横移换镜：
// ① s3_08 灰紫半透明「前任机主」与青色「新号主」对站，黄号码牌（钥匙）沿虚线弧从前任飞到新号主，黄标「反过来」，红章「新号主也受罪」；
//    s3_09 新号主退到左侧，号码牌贴到手机顶部，手机里红边「催收短信 · 第N天」一条条往上顶（「西安」「每天」标签），
//    念到「前任机主」时红虚线从手机指向右侧变亮的灰紫前任机主，紫标「催的是前任机主」，新号主头顶冒「？」，角标「新华社 · 2026-04-09」；
// ② s3_10 甩到「湖南」：红色大数「每月 −¥40」，话费账单卡（增值业务费）里 1–6 月格子逐月变红「−40」；
//    念到「运营商」账单下移，橙色营业厅把号码牌递出，牌上还挂着没撕掉的灰色「残留：增值业务」贴纸，橙标「放号前没清理干净」，角标「检察日报 · 2026-07-13」；
//    s3_11 天蓝法槌砸在账单上，绿 ¥ 从运营商飞回，月份格翻绿「退40」，绿大卡「法院判运营商退钱」。
K.def('rev', { acc: K.C.purple, acc2: K.C.green, bg: '#07060f' }, (S, K) => {
  const { C, a, b, w, lerp, smooth, E, springIn, el, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 4801, { floorY: 700 });
  el('style', null, document.head, `
.rv-pl{position:absolute;display:flex;align-items:center;gap:6px;padding:12px 10px 12px 30px;border-radius:22px;border:5px solid ${C.yellow};background:rgba(22,20,2,.95);box-shadow:0 0 30px rgba(228,221,14,.5),inset 0 0 18px rgba(228,221,14,.15);white-space:nowrap;transform-style:flat}
.rv-pl span{font:900 60px/1.1 ${MONO};color:${C.yellow};text-shadow:0 0 10px rgba(228,221,14,.55);letter-spacing:1px}
.rv-pl svg{display:block;overflow:visible}
.rv-ph{position:absolute;width:430px;height:640px;border-radius:50px;border:6px solid ${C.cyan};background:#04070e;box-shadow:0 0 34px rgba(55,207,213,.45),inset 0 0 22px rgba(55,207,213,.1);transform-style:flat;overflow:hidden;box-sizing:border-box}
.rv-ph .hd{position:absolute;left:0;right:0;top:0;height:86px;border-bottom:3px solid rgba(55,207,213,.35);background:#071824;z-index:2;font:900 38px/92px ${CJK};color:#e8ebef;text-align:center}
.rv-ph .hd b{color:${C.red};text-shadow:0 0 10px rgba(255,59,92,.6)}
.rv-ph .ms{position:absolute;left:18px;top:0;width:382px;padding:12px 18px;border-radius:20px 20px 20px 6px;background:rgba(48,8,16,.96);border:3px solid ${C.red};box-sizing:border-box;box-shadow:0 0 14px rgba(255,59,92,.35)}
.rv-ph .ms s{display:block;text-decoration:none;font:800 34px/1.3 ${CJK};color:${C.red}}
.rv-ph .ms s em{font:900 34px/1.3 ${MONO};font-style:normal}
.rv-ph .ms u{display:block;text-decoration:none;font:800 34px/1.3 ${CJK};color:#f3e3e7;white-space:nowrap}
.rv-q{position:absolute;font:900 96px/1 ${CJK};color:${C.yellow};text-shadow:0 0 16px rgba(228,221,14,.7);transform-style:flat}
.rv-bill{position:absolute;width:880px;height:300px;border-radius:30px;border:4px solid ${C.red};background:rgba(12,4,8,.95);box-shadow:0 0 36px rgba(255,59,92,.3);transform-style:flat;box-sizing:border-box}
.rv-bill .bt{position:absolute;left:34px;top:22px;font:900 42px/1.2 ${CJK};color:#f2e6ea;white-space:nowrap}
.rv-bill .bt b{color:${C.red}}
.rv-bill .gr{position:absolute;left:28px;right:28px;top:100px;display:flex;justify-content:space-between}
.rv-bill .mo{width:126px;height:166px;border-radius:20px;border:4px solid #3a2530;background:#140a10;box-sizing:border-box;text-align:center}
.rv-bill .mo s{display:block;margin-top:14px;text-decoration:none;font:800 34px/1.2 ${CJK};color:#8d8792}
.rv-bill .mo b{display:block;margin-top:14px;font:900 44px/1.2 ${MONO};color:#3a2530;white-space:nowrap}
.rv-bill .mo.on{border-color:${C.red};background:rgba(60,8,20,.95);box-shadow:0 0 20px rgba(255,59,92,.5)}
.rv-bill .mo.on s{color:#f2e6ea}.rv-bill .mo.on b{color:${C.red};text-shadow:0 0 10px rgba(255,59,92,.6)}
.rv-bill .mo.ok{border-color:${C.green};background:rgba(6,40,20,.95);box-shadow:0 0 20px rgba(62,240,138,.45)}
.rv-bill .mo.ok s{color:#e6f6ec}.rv-bill .mo.ok b{color:${C.green};text-shadow:0 0 10px rgba(62,240,138,.6);font-size:38px}
.rv-fee{position:absolute;padding:16px 30px;border-radius:26px 26px 26px 8px;border:4px solid ${C.red};background:rgba(48,8,16,.96);font:800 40px/1.3 ${CJK};color:#f3e3e7;white-space:nowrap;box-shadow:0 0 22px rgba(255,59,92,.4);transform-style:flat}
.rv-fee b{color:${C.red}}
.rv-shop{position:absolute;width:260px;height:230px;transform-style:flat}
.rv-shop svg{position:absolute;left:0;top:0;overflow:visible}
.rv-stk{position:absolute;padding:8px 20px;border-radius:12px;border:3px dashed #9aa3b0;background:rgba(40,44,52,.96);font:800 34px/1.25 ${CJK};color:#d4d9e0;white-space:nowrap;transform-style:flat}
.rv-dust{position:absolute;width:14px;height:14px;border-radius:50%;background:#9aa3b0;transform-style:flat}
.rv-gv{position:absolute;width:300px;height:240px;transform-style:flat}
.rv-gv svg{position:absolute;left:0;top:0;overflow:visible}
.rv-coin{position:absolute;width:70px;height:70px;border-radius:50%;border:5px solid ${C.green};background:radial-gradient(circle at 35% 35%,#0d5a2e,#03200f);font:900 40px/60px ${MONO};color:${C.green};text-align:center;box-shadow:0 0 14px rgba(62,240,138,.55);transform-style:flat;box-sizing:border-box}
.rv-ring{position:absolute;width:300px;height:300px;border-radius:50%;border:6px solid ${C.sky};transform-style:flat}
`);
  // ---------- 共用：号码牌（钥匙）
  const keySVG = `<svg width="124" height="64" viewBox="0 0 124 64"><g fill="${C.yellow}" style="filter:drop-shadow(0 0 6px ${C.yellow})"><rect x="0" y="22" width="120" height="16" rx="5"/><rect x="58" y="36" width="14" height="22" rx="3"/><rect x="84" y="36" width="12" height="16" rx="3"/><rect x="104" y="36" width="16" height="26" rx="3"/></g></svg>`;
  const plate = () => el('div', 'rv-pl', S.world, `<span>138 **** 8899</span>${keySVG}`);
  // ---------- ① 新号主 vs 前任机主
  const GH = K.person(S.world, C.purple, '前任机主');
  const NEW = K.person(S.world, C.cyan, null, true);
  const NEWL = K.lb(S.world, C.cyan, '新号主');
  const PL1 = plate();
  const LL = K.lines(S.world, 1400, 2000), LLB = K.lines(S.world, 1400, 2000);
  const ARC = K.path(LL, 'M -250 -330 Q -10 -600 220 -330', C.yellow, 6);
  const HEAD = K.path(LL, 'M 186 -340 L 222 -330 L 206 -364', C.yellow, 7);
  const FAN = K.lb(S.world, C.yellow, '反过来'); FAN.style.fontSize = '50px';
  const SUF = K.bigc(S.world, C.red, '新号主也受罪'); SUF.style.fontSize = '74px';
  // ---------- s3_09 催债短信
  const PH = el('div', 'rv-ph', S.world, '<div class="hd">短信 · <b>催收</b></div>');
  const NMS = 7;
  const MS = Array.from({ length: NMS }, (_, i) => el('div', 'ms', PH, `<s>催收短信 · 第<em>${i + 1}</em>天</s><u>您已逾期，请尽快还款</u>`));
  PH.appendChild(PH.firstChild); // 标题栏压在最上层
  const XA = K.lb(S.world, C.sky, '西安'); XA.style.fontSize = '46px';
  const DAY = K.lb(S.world, C.red, '每天');
  const QM = [0, 1].map(() => el('div', 'rv-q', S.world, '？'));
  const TOGH = K.path(LL, 'M 0 0', C.red, 5, '14 12');
  const WHO = K.lb(S.world, C.purple, '催的是前任机主'); WHO.style.fontSize = '46px';
  const SRCA = K.src(S.world, '新华社 · 2026-04-09');
  // ---------- ② 湖南 增值业务费
  const HN = K.lb(S.world, C.sky, '湖南'); HN.style.fontSize = '46px';
  const N40 = K.num(S.world, C.red, '每月 −¥40'); N40.style.fontSize = '104px';
  const BILL = el('div', 'rv-bill', S.world, `<div class="bt">话费账单 · <b>增值业务费</b></div><div class="gr">${[1, 2, 3, 4, 5, 6].map((m) => `<div class="mo"><s>${m}月</s><b>−40</b></div>`).join('')}</div>`);
  const MOS = [...BILL.querySelectorAll('.mo')], MOB = MOS.map((m) => m.querySelector('b'));
  const FEE = el('div', 'rv-fee', S.world, '<b>【扣费提醒】</b>增值业务费 40元');
  const SHOP = el('div', 'rv-shop', S.world, `<svg width="260" height="230" viewBox="0 0 260 230"><defs><filter id="rv_g"><feGaussianBlur stdDeviation="7"/></filter></defs>
    <g fill="none" stroke="${C.orange}" stroke-linejoin="round" stroke-linecap="round"><g stroke-width="16" opacity=".45" filter="url(#rv_g)"><path d="M20 80 L130 18 L240 80"/><rect x="34" y="80" width="192" height="140" rx="10"/></g>
    <g stroke-width="7"><rect x="34" y="80" width="192" height="140" rx="10" fill="rgba(14,8,2,.95)"/><path d="M20 80 L130 18 L240 80"/><rect x="104" y="140" width="52" height="80" rx="6" fill="${C.orange}" fill-opacity=".2"/><rect x="54" y="104" width="38" height="34" rx="5" fill="${C.orange}" fill-opacity=".25"/><rect x="168" y="104" width="38" height="34" rx="5" fill="${C.orange}" fill-opacity=".25"/></g></g></svg>`);
  const SHOPL = K.lb(S.world, C.orange, '运营商');
  const PL2 = plate();
  const STK = el('div', 'rv-stk', S.world, '残留：增值业务');
  const DUST = Array.from({ length: 8 }, () => el('div', 'rv-dust', S.world));
  const GIVE = K.path(LLB, 'M 0 0', C.orange, 5, '14 12');
  const DIRTY = K.lb(S.world, C.orange, '放号前没清理干净'); DIRTY.style.fontSize = '44px';
  const SRCB = K.src(S.world, '检察日报 · 2026-07-13');
  // ---------- s3_11 法槌 + 退钱
  const GV = el('div', 'rv-gv', S.world, `<svg width="300" height="240" viewBox="0 0 300 240"><g stroke="${C.sky}" stroke-width="7" stroke-linejoin="round" style="filter:drop-shadow(0 0 10px ${C.sky})">
    <rect x="40" y="30" width="170" height="74" rx="18" fill="#08243a"/><rect x="24" y="22" width="26" height="90" rx="8" fill="#0d3350"/><rect x="200" y="22" width="26" height="90" rx="8" fill="#0d3350"/>
    <rect x="112" y="102" width="26" height="130" rx="10" fill="#0d3350"/></g></svg>`);
  const RING = el('div', 'rv-ring', S.world);
  const COURT = K.lb(S.world, C.sky, '法院');
  const COINS = Array.from({ length: 6 }, () => el('div', 'rv-coin', S.world, '¥'));
  const REF = K.bigc(S.world, C.green, '法院判运营商退钱'); REF.style.fontSize = '64px';

  // ---------- 时间
  const T0 = a('s3_08') - 0.35, TE = a('s4_01') - 0.35;
  const t8 = a('s3_08'), tFan = w('s3_08', '反过来'), tNew = w('s3_08', '新号主'), tSuf = w('s3_08', '受罪');
  const t9 = a('s3_09'), tXa = w('s3_09', '西安'), tDay = w('s3_09', '每天'), tCui = w('s3_09', '催债'), tQian = w('s3_09', '前任机主'), b9 = b('s3_09');
  const t10 = a('s3_10'), tHn = w('s3_10', '湖南'), tMon = w('s3_10', '每个月'), t40 = w('s3_10', '40元'), tZz = w('s3_10', '增值业务费'), tYys = w('s3_10', '运营商'), tQl = w('s3_10', '没清理干净'), b10 = b('s3_10');
  const t11 = a('s3_11'), tFy = w('s3_11', '法院'), tTui = w('s3_11', '退钱');
  const tSlam = t11 + 0.35;
  K.HITS.push([tSuf, 0.3], [tCui, 0.15], [t40 + 0.1, 0.2], [tSlam, 0.45]);
  const tA = t9 - 0.45; // ① 内部重排
  const tB = tYys - 0.15; // ② 内部重排
  const GAP = 1300, tPan = t10 - 0.35;
  const pan = (t) => E.inOutCubic(smooth(tPan - 0.3, tPan + 0.35, t)) * GAP;
  const vis = (t, g) => 1 - smooth(500, 1100, Math.abs(g * GAP - pan(t)));
  const re = (t) => E.inOutCubic(smooth(tA, tA + 0.6, t));
  const reB = (t) => E.inOutCubic(smooth(tB, tB + 0.55, t));
  const tMsg = Array.from({ length: NMS }, (_, i) => t9 + 0.05 + i * (b9 - t9 - 0.2) / (NMS - 1));
  const tMo = Array.from({ length: 6 }, (_, i) => tMon + 0.15 + i * (tYys - 0.25 - tMon - 0.15) / 5);

  S.update = (t) => {
    const swing = FX.bell(clamp((t - tPan + 0.3) / 0.65, 0, 1));
    K.cam(S, FX.poseTrack([[T0, { dist: -80, yaw: -4, pitch: 4 }], [tSuf, { dist: 50, yaw: 3, pitch: 5 }, 'inOutSine'], [t9 + 0.4, { dist: -20, yaw: -3, pitch: 4 }, 'inOutSine'],
      [tQian, { dist: 60, yaw: 3, pitch: 5 }, 'inOutSine'], [t10 + 0.3, { dist: -40, yaw: -3, pitch: 4 }, 'inOutSine'], [tYys + 0.4, { dist: 40, yaw: 3, pitch: 6 }, 'inOutSine'],
      [tSlam, { dist: 70, yaw: -2, pitch: 4 }, 'inOutSine'], [TE, { dist: 10, yaw: 2, pitch: 5 }, 'inOutSine']], t), t, 4801, 0.9);
    S.world.style.transform += ` rotateY(${(-6 * swing).toFixed(2)}deg)`;
    S.bd.update(t, 0);
    const P = pan(t), X = (g, x) => g * GAP - P + x;
    const v0 = vis(t, 0), v1 = vis(t, 1);
    const O = smooth(T0 - 1, T0 - 0.7, t);
    FX.place(LL.e, { x: X(0, 0), y: 0, z: 5 }); FX.place(LLB.e, { x: X(1, 0), y: 0, z: 5 });

    // ===== ① 对站 → 手机
    const r = re(t);
    const ghIn = Math.min(1, springIn(t, T0 - 1, { freq: 1.8 }));
    const ghO = lerp(0.6, 0.22, r) + 0.5 * smooth(tQian - 0.2, tQian + 0.1, t);
    K.pc(GH, { x: X(0, lerp(-260, 385, r)), y: lerp(-60, 40, r) + 6 * Math.sin(t * 1.6), z: lerp(-200, 0, ghIn), s: lerp(1.6, 0.95, r) * (1 + 0.08 * FX.pulse(t, tQian, 0.05, 0.35)), o: O * v0 * ghO });
    const nIn = Math.min(1, springIn(t, T0 - 0.8, { freq: 1.8 }));
    const nx = lerp(260, -360, r), ny = lerp(-60, 40, r), ns = lerp(1.6, 1.0, r);
    const shiver = 3 * Math.sin(t * 31) * smooth(tSuf - 0.1, tSuf + 0.1, t) * (1 - smooth(tSuf + 0.6, tSuf + 0.9, t));
    K.pc(NEW, { x: X(0, nx + shiver), y: ny, z: lerp(-200, 0, nIn), s: ns, o: O * v0 });
    const nlk = springIn(t, tNew - 0.1, { freq: 2.4 });
    K.pc(NEWL, { x: X(0, nx), y: ny + 144 * ns + 26, z: 40, s: lerp(1.4, 1, Math.min(1, nlk)), o: v0 * smooth(tNew - 0.15, tNew, t) });
    // 号码牌：前任头顶 → 弧线 → 新号主头顶 → 手机顶部
    const fk = E.inOutCubic(smooth(tFan - 0.05, tFan + 0.65, t));
    const ax = lerp(-250, 220, fk), ay = (1 - fk) * (1 - fk) * -330 + 2 * (1 - fk) * fk * -600 + fk * fk * -330;
    const pIn = Math.min(1, springIn(t, T0 - 0.7, { freq: 2 }));
    const px = lerp(ax, 40, r), py = lerp(ay - 90, -505, r), ps = lerp(0.62, 0.58, r);
    K.pc(PL1, { x: X(0, px), y: py + 4 * Math.sin(t * 2.2), z: lerp(-200, 50, pIn), rz: lerp(-8 * Math.sin(fk * Math.PI), 0, r), s: ps * (1 + 0.1 * FX.pulse(t, tFan + 0.65, 0.05, 0.3)), o: O * v0 });
    ARC.draw(smooth(tFan - 0.1, tFan + 0.5, t) * (1 - r));
    const ho = smooth(tFan + 0.35, tFan + 0.5, t) * (1 - r);
    HEAD.draw(1); HEAD.p.style.opacity = ho.toFixed(3);
    const fan = springIn(t, tFan - 0.1, { freq: 2.4 });
    K.pc(FAN, { x: X(0, 0), y: -150, z: lerp(-200, 80, Math.min(1, fan)), s: lerp(1.6, 1, Math.min(1, fan)), o: v0 * smooth(tFan - 0.15, tFan, t) * (1 - r) });
    const sk = springIn(t, tSuf - 0.12, { freq: 2.2, damp: 0.45 });
    K.pc(SUF, { x: X(0, 0), y: 300, z: lerp(-300, 120, Math.min(1, sk)), s: lerp(2, 1, Math.min(1, sk)), rz: -4, o: v0 * smooth(tSuf - 0.15, tSuf, t) * (1 - smooth(tA, tA + 0.3, t)) });
    // 手机 + 短信
    const phk = springIn(t, tA + 0.15, { freq: 1.8 });
    K.pc(PH, { x: X(0, 40), y: -130, z: lerp(-400, 0, Math.min(1, phk)), rx: lerp(20, 0, Math.min(1, phk)), s: 1 + 0.03 * FX.pulse(t, tCui, 0.05, 0.3), o: v0 * smooth(tA + 0.1, tA + 0.35, t) });
    const IH = 640 - 12; // 内高
    MS.forEach((m, i) => {
      let slot = 0; for (let j = i + 1; j < NMS; j++) slot += E.outCubic(smooth(tMsg[j], tMsg[j] + 0.28, t));
      const k = Math.min(1, springIn(t, tMsg[i], { freq: 2.6 }));
      const y = IH - 22 - 118 * (slot + 1) + 40 * (1 - k);
      m.style.transform = `translate(0px,${y.toFixed(1)}px) scale(${lerp(0.6, 1, k).toFixed(3)})`;
      m.style.transformOrigin = '0 100%';
      m.style.opacity = smooth(tMsg[i] - 0.05, tMsg[i] + 0.05, t).toFixed(3);
    });
    const xak = springIn(t, tXa - 0.1, { freq: 2.4 });
    K.pc(XA, { x: X(0, -370), y: -420, z: lerp(-200, 60, Math.min(1, xak)), s: lerp(1.5, 1, Math.min(1, xak)), o: v0 * smooth(tXa - 0.15, tXa, t) });
    const dk = springIn(t, tDay - 0.1, { freq: 2.4 });
    K.pc(DAY, { x: X(0, -370), y: -320, z: lerp(-200, 60, Math.min(1, dk)), s: lerp(1.5, 1, Math.min(1, dk)) * (1 + 0.05 * Math.sin(t * 6) * smooth(tDay, tDay + 0.3, t)), o: v0 * smooth(tDay - 0.15, tDay, t) });
    // 指向前任
    const g0 = smooth(tQian - 0.25, tQian + 0.35, t);
    const sx = 255, sy = -150, ex = 375, ey = -80;
    TOGH.p.setAttribute('d', `M ${sx.toFixed(1)} ${sy} C ${(sx + 80).toFixed(1)} ${sy - 80}, ${(ex + 40).toFixed(1)} ${ey - 120}, ${ex.toFixed(1)} ${ey}`);
    TOGH.p.style.opacity = (v0 * g0).toFixed(3); TOGH.p.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1));
    const wk = springIn(t, tQian - 0.1, { freq: 2.4 });
    K.pc(WHO, { x: X(0, 60), y: 300, z: lerp(-200, 100, Math.min(1, wk)), s: lerp(1.5, 1, Math.min(1, wk)), o: v0 * smooth(tQian - 0.15, tQian, t) });
    QM.forEach((q, i) => {
      const qt = tQian + 0.15 + i * 0.2, qk = springIn(t, qt, { freq: 2.6 });
      K.pc(q, { x: X(0, -360 + (i ? 70 : -60)), y: -130 - (i ? 40 : 0) + 6 * Math.sin(t * 3 + i), z: 60, rz: i ? 14 : -10, s: lerp(0.3, i ? 0.8 : 1, Math.min(1.1, qk)), o: v0 * smooth(qt - 0.05, qt + 0.05, t) });
    });
    K.pc(SRCA, { x: X(0, -290), y: 300, z: 30, o: v0 * smooth(tXa, tXa + 0.3, t) });

    // ===== ② 湖南：账单 → 运营商 → 判决
    const rb = reB(t);
    const hk = springIn(t, tHn - 0.1, { freq: 2.4 });
    K.pc(HN, { x: X(1, -370), y: -500, z: lerp(-200, 60, Math.min(1, hk)), s: lerp(1.5, 1, Math.min(1, hk)), o: v1 * smooth(tHn - 0.15, tHn, t) });
    const nk = springIn(t, t40 - 0.12, { freq: 2.2, damp: 0.45 });
    K.pc(N40, { x: X(1, 60), y: -330, z: lerp(-300, 80, Math.min(1, nk)) - 300 * rb, s: lerp(1.8, 1, Math.min(1, nk)) * (1 + 0.05 * FX.pulse(t, tMo[0], 0.05, 0.3)), o: v1 * smooth(t40 - 0.15, t40, t) * (1 - rb) });
    const bk = springIn(t, tPan + 0.25, { freq: 1.8 });
    const by = lerp(-60, 70, rb), bs = 1;
    const slamK = FX.pulse(t, tSlam, 0.03, 0.22);
    K.pc(BILL, { x: X(1, 0), y: by + 14 * slamK, z: lerp(-400, 0, Math.min(1, bk)), rx: lerp(25, 0, Math.min(1, bk)), s: bs * (1 - 0.03 * slamK), o: v1 });
    
    const refT = (i) => tSlam + 0.65 + i * 0.08;
    BILL.style.borderColor = t > refT(5) ? C.green : C.red;
    MOS.forEach((m, i) => {
      const on = t >= tMo[i], ok = t >= refT(i);
      m.classList.toggle('on', on && !ok); m.classList.toggle('ok', ok);
      const txt = ok ? '退40' : '−40'; if (MOB[i].textContent !== txt) MOB[i].textContent = txt;
      const p = FX.pulse(t, tMo[i], 0.04, 0.25) + FX.pulse(t, refT(i), 0.04, 0.25);
      m.style.transform = `scale(${(1 + 0.12 * p).toFixed(3)})`;
    });
    const fek = springIn(t, tMon - 0.12, { freq: 2.4 });
    K.pc(FEE, { x: X(1, 0), y: 220, z: lerp(-200, 80, Math.min(1, fek)) + 20 * FX.pulse(t, tMo[3], 0.05, 0.3), s: lerp(1.5, 1, Math.min(1, fek)), o: v1 * smooth(tMon - 0.15, tMon, t) * (1 - rb) });
    // 运营商 + 号码牌 + 残留贴纸
    const shk = springIn(t, tB + 0.05, { freq: 1.9 });
    const SX = -300, SY = -380;
    K.pc(SHOP, { x: X(1, SX), y: SY, z: lerp(-300, 0, Math.min(1, shk)), s: 1 + 0.05 * FX.pulse(t, tTui, 0.05, 0.3), o: v1 * smooth(tB, tB + 0.25, t) });
    K.pc(SHOPL, { x: X(1, SX), y: SY + 150, z: 40, o: v1 * smooth(tB + 0.15, tB + 0.35, t) });
    const gv = E.outCubic(smooth(tB + 0.25, tB + 0.85, t));
    const qx = lerp(SX + 60, 180, gv), qy = lerp(SY + 40, -430, gv);
    K.pc(PL2, { x: X(1, qx), y: qy + 4 * Math.sin(t * 2.2), z: 50, s: lerp(0.2, 0.58, gv), rz: lerp(-20, -3, gv), o: v1 * smooth(tB + 0.2, tB + 0.35, t) });
    GIVE.p.setAttribute('d', `M ${SX + 120} ${SY - 40} Q -40 ${SY - 150} 10 -440`);
    GIVE.p.style.opacity = (v1 * smooth(tB + 0.3, tB + 0.6, t) * (1 - smooth(tSlam, tSlam + 0.4, t))).toFixed(3); GIVE.p.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1));
    const stt = tB + 0.75, stk = Math.min(1, springIn(t, stt, { freq: 2.2, damp: 0.4 }));
    const swingS = 5 * Math.sin(t * 3.1) * smooth(stt, stt + 0.4, t);
    K.pc(STK, { x: X(1, 160), y: lerp(-430, -335, stk), z: 70, rz: 5 + swingS, s: lerp(0.4, 1, stk), o: v1 * smooth(stt - 0.05, stt + 0.1, t) * (1 - smooth(tSlam, tSlam + 0.35, t)) });
    DUST.forEach((d, i) => {
      const u = ((t - stt) * 0.6 + i / DUST.length) % 1;
      if (t < stt || v1 < 0.05) { d.style.opacity = 0; return; }
      K.pc(d, { x: X(1, 160 + 150 * Math.sin(i * 2.4) + 20 * Math.sin(u * 5 + i)), y: -330 + 70 * u + 20 * Math.cos(i * 1.7), z: 80, s: 0.6 + 0.5 * Math.sin(i), o: v1 * 0.7 * smooth(0, 0.15, u) * (1 - smooth(0.6, 1, u)) * (1 - smooth(tSlam, tSlam + 0.3, t)) });
    });
    const dq = springIn(t, tQl - 0.12, { freq: 2.4 });
    K.pc(DIRTY, { x: X(1, 60), y: -220, z: lerp(-200, 100, Math.min(1, dq)), s: lerp(1.5, 1, Math.min(1, dq)), rz: -2, o: v1 * smooth(tQl - 0.15, tQl, t) * (1 - smooth(t11 - 0.4, t11 - 0.1, t)) });
    K.pc(SRCB, { x: X(1, 290), y: -522, z: 30, o: v1 * smooth(tHn, tHn + 0.3, t) });
    // 法槌
    const gin = smooth(t11 - 0.3, t11, t);
    const gr = t < tSlam ? lerp(-45, 10, E.inCubic(smooth(t11 - 0.1, tSlam, t))) : 10 - 10 * smooth(tSlam, tSlam + 0.25, t) - 18 * smooth(tSlam + 0.5, TE, t) * 0;
    K.pc(GV, { x: X(1, 345), y: by - 210 - 40 * (1 - gin), z: 120, rz: gr, s: 0.9, o: v1 * gin });
    K.pc(COURT, { x: X(1, 360), y: by - 360, z: 130, o: v1 * smooth(tFy - 0.1, tFy + 0.05, t) });
    const rk = smooth(tSlam, tSlam + 0.5, t);
    K.pc(RING, { x: X(1, 260), y: by - 80, z: 60, rx: 60, s: lerp(0.3, 2.2, rk), o: v1 * (1 - rk) * smooth(tSlam - 0.01, tSlam + 0.02, t) * 0.9 });
    COINS.forEach((c, i) => {
      const ct = tSlam + 0.1 + i * 0.08, u = E.inOutSine(smooth(ct, ct + 0.55, t));
      const tx = X(1, -365 + i * 146), ty = by - 30;
      const x0 = X(1, SX), y0 = SY;
      K.pc(c, { x: lerp(x0, tx, u), y: lerp(y0, ty, u) - 160 * Math.sin(u * Math.PI), z: 140, rz: 360 * u, s: 0.9, o: v1 * smooth(ct, ct + 0.05, t) * (1 - smooth(0.85, 1, u)) });
    });
    const fk2 = springIn(t, tTui - 0.12, { freq: 2.2, damp: 0.45 });
    K.pc(REF, { x: X(1, 0), y: 305, z: lerp(-100, 60, Math.min(1, fk2)), s: lerp(1.35, 1, Math.min(1, fk2)), o: v1 * smooth(tFy - 0.1, tFy + 0.1, t) });
  };
});
