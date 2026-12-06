// key（s2_01–s2_05）：验证码 ≠ 账号主人。
// ① s2_01 粉色大字「问题出在哪？」+ 一排 App 方块（网盘/社交/支付/音乐App），每块下挂一把锁，锁标「手机号+验证码」；
// ② s2_02 底部青色新号主手机弹出绿边短信「验证码 482913」，电流飞向四把锁，锁逐个打开变绿；标题换成「收到验证码 ＝ 账号主人」；
// ③ s2_03 App 排退远，新号主移到右侧，黄色钥匙号码牌「138 **** 8899」→ 手的箭头，绿标签「✓ 只证明：你现在拿着这个号」；
// ④ s2_04 左侧浮现半透明紫色「前任机主」+「几年前」+ 网盘方块里的照片；中间红「≠」，红标签「✕ 证明不了：你就是当年那个人」；
// ⑤ s2_05 紫色绑定线断开，号码牌（钥匙）转手到新号主，标签变「陌生人」，钥匙插进网盘锁，锁开、照片飞出，标签「钥匙 → 陌生人手里」。
// 全程角标「南方人物周刊 · 2026-09-28」。
K.def('key', { acc: K.C.yellow, acc2: K.C.cyan, bg: '#05070e' }, (S, K) => {
  const { C, a, b, w, lerp, smooth, E, springIn, el, ap, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 2402, { floorY: 640 });
  el('style', null, document.head, `
.ky-app{position:absolute;width:190px;height:170px;border-radius:30px;border:5px solid var(--c);background:linear-gradient(180deg,color-mix(in srgb,var(--c) 18%,#080c16),#060910);box-shadow:0 0 26px color-mix(in srgb,var(--c) 45%,transparent);transform-style:flat;box-sizing:border-box}
.ky-app .ic{position:absolute;left:0;right:0;top:16px;height:80px;display:flex;align-items:center;justify-content:center;font:900 64px/1 ${CJK};color:var(--c);text-shadow:0 0 12px var(--c)}
.ky-app .nm{position:absolute;left:0;right:0;bottom:14px;text-align:center;font:900 36px/1.2 ${CJK};color:#eef2f6;white-space:nowrap}
.ky-lock{position:absolute;width:100px;height:116px;transform-style:flat}
.ky-lock .sh{position:absolute;left:20px;top:0;width:60px;height:66px;border-radius:30px 30px 0 0;border:11px solid var(--c);border-bottom:0;box-sizing:border-box;transform-origin:85% 100%}
.ky-lock .bd{position:absolute;left:0;top:48px;width:100px;height:68px;border-radius:14px;background:var(--c);box-shadow:0 0 18px color-mix(in srgb,var(--c) 70%,transparent)}
.ky-lock .bd:after{content:'';position:absolute;left:42px;top:18px;width:16px;height:28px;border-radius:8px;background:#11140a}
.ky-sms{position:absolute;padding:14px 26px;border-radius:26px 26px 26px 6px;background:rgba(4,14,8,.95);border:4px solid #3ef08a;box-shadow:0 0 26px rgba(62,240,138,.5);white-space:nowrap;transform-style:flat}
.ky-sms span{font:900 36px/1.2 ${CJK};color:#bff5d4}
.ky-sms b{font:900 44px/1.2 ${MONO};color:#3ef08a;margin-left:12px;letter-spacing:2px}
.ky-plate{position:absolute;display:flex;align-items:center;transform-style:flat}
.ky-plate .bo{padding:14px 26px;border-radius:22px;border:5px solid #e4dd0e;background:linear-gradient(180deg,#1d1b05,#0b0a03);box-shadow:0 0 30px rgba(228,221,14,.5);font:900 50px/1.1 ${MONO};color:#e4dd0e;text-shadow:0 0 10px rgba(228,221,14,.6);white-space:nowrap}
.ky-plate .sf{width:96px;height:34px;margin-left:-4px;background:#e4dd0e;box-shadow:0 0 14px rgba(228,221,14,.6);clip-path:polygon(0 0,100% 0,100% 55%,88% 55%,88% 100%,74% 100%,74% 55%,60% 55%,60% 85%,46% 85%,46% 55%,0 55%)}
.ky-ph{position:absolute;width:76px;height:58px;border-radius:8px;border:3px solid #e8ebef;background:linear-gradient(180deg,#4fc3f7 0 45%,#1b3a54 45%);overflow:hidden;transform-style:flat}
.ky-ph:after{content:'';position:absolute;left:8px;bottom:0;width:60px;height:30px;background:#3ef08a;clip-path:polygon(0 100%,35% 20%,55% 60%,72% 35%,100% 100%)}
.ky-ph:before{content:'';position:absolute;right:10px;top:6px;width:14px;height:14px;border-radius:50%;background:#e4dd0e}
.ky-neq{position:absolute;font:900 170px/1 ${MONO};color:#ff3b5c;text-shadow:0 0 22px #ff3b5c;transform-style:flat}
.ky-zap{position:absolute;width:22px;height:22px;border-radius:50%;background:#3ef08a;box-shadow:0 0 16px #3ef08a,0 0 30px #3ef08a;transform-style:flat}
`);
  // ---------- 常驻：出处
  const SRC = K.src(S.hudw, '南方人物周刊 · 2026-09-28');
  // ---------- ① ② 标题 + App 排 + 锁
  const Q = K.bigc(S.world, C.pink, '问题出在哪？'); Q.style.fontSize = '84px';
  const EQ = K.bigc(S.world, C.green, '收到验证码 ＝ 账号主人'); EQ.style.fontSize = '58px';
  const CLOUD = `<svg width="90" height="60" viewBox="0 0 90 60"><path d="M22 56 H70 A16 16 0 0 0 72 24 A22 22 0 0 0 32 16 A17 17 0 0 0 10 36 A10 10 0 0 0 22 56 Z" fill="none" stroke="${C.sky}" stroke-width="7"/></svg>`;
  const BUB = `<svg width="80" height="66" viewBox="0 0 80 66"><path d="M10 6 H70 A6 6 0 0 1 76 12 V42 A6 6 0 0 1 70 48 H30 L14 62 V48 H10 A6 6 0 0 1 4 42 V12 A6 6 0 0 1 10 6 Z" fill="none" stroke="${C.green}" stroke-width="7"/></svg>`;
  const APPS = [[C.sky, CLOUD, '网盘'], [C.green, BUB, '社交'], [C.red, '¥', '支付'], [C.pink, '♪', '音乐App']].map(([c, ic, nm]) => {
    const e = el('div', 'ky-app', S.world, `<div class="ic">${ic}</div><div class="nm">${nm}</div>`); e.style.setProperty('--c', c); return e;
  });
  const LOCKS = APPS.map(() => { const e = el('div', 'ky-lock', S.world, '<div class="sh"></div><div class="bd"></div>'); e.style.setProperty('--c', C.yellow); return { e, sh: e.firstChild }; });
  const LKL = K.lb(S.world, C.yellow, '锁：手机号＋验证码');
  const ZAP = APPS.map(() => el('div', 'ky-zap', S.world));
  const LL = K.lines(S.world, 1400, 2000);
  const ZL = APPS.map(() => K.path(LL, 'M0 0', C.green, 5, '12 10'));
  // ---------- 人物 / 号码牌 / 短信
  const NEW = K.person(S.world, C.cyan, '新号主', true); const NEWL = NEW.querySelector('.wk-lb');
  const SMS = el('div', 'ky-sms', S.world, '<span>验证码</span><b>482913</b>');
  const PLATE = el('div', 'ky-plate', S.world, '<div class="bo">138 **** 8899</div><div class="sf"></div>');
  const ARR = K.path(LL, 'M0 0', C.yellow, 7);
  const ARRH = K.path(LL, 'M0 0', C.yellow, 7);
  const OKL = K.lb(S.world, C.green, '✓ 只证明：你现在拿着这个号');
  // ---------- ④ 前任机主 + 照片 + ≠
  const OLD = K.person(S.world, C.purple, '前任机主', true);
  const TOLD = K.lb(S.world, C.purple, '几年前'), TNOW = K.lb(S.world, C.cyan, '现在');
  const DISK = el('div', 'ky-app', S.world, `<div class="ic">${CLOUD}</div><div class="nm">网盘</div>`); DISK.style.setProperty('--c', C.sky);
  const DLK = el('div', 'ky-lock', S.world, '<div class="sh"></div><div class="bd"></div>'); const DSH = DLK.firstChild;
  const PHS = [0, 1, 2].map(() => el('div', 'ky-ph', S.world));
  const UPL = K.lb(S.world, C.sky, '注册 · 上传照片');
  const NEQ = el('div', 'ky-neq', S.world, '≠');
  const NOL = K.lb(S.world, C.red, '✕ 证明不了：你就是当年那个人');
  const BIND = K.path(LL, 'M0 0', C.purple, 6, '14 12');
  const CUT = K.xmark(S.world); CUT.style.fontSize = '90px';
  const TRN = K.lb(S.world, C.orange, '转手');
  const FIN = K.lb(S.world, C.orange, '钥匙 → 陌生人手里'); FIN.style.fontSize = '48px';

  // ---------- 时间
  const T0 = a('s2_01') - 0.35, TE = a('s3_01') - 0.35;
  const t1 = a('s2_01'), t2 = a('s2_02'), tCode = w('s2_02', '验证码'), tOwn = w('s2_02', '主人');
  const t3 = a('s2_03'), tHold = w('s2_03', '现在拿着');
  const t4 = a('s2_04'), tYrs = w('s2_04', '几年前'), tPic = w('s2_04', '上传照片'), tSame = w('s2_04', '那个人');
  const t5 = a('s2_05'), tTurn = w('s2_05', '转手'), tKey = w('s2_05', '钥匙'), tStr = w('s2_05', '陌生人');
  const tLk = APPS.map((_, i) => tCode + 0.35 + i * 0.28);
  K.HITS.push([t1 + 0.05, 0.3], [tOwn, 0.35], [tYrs + 0.6, 0.3], [tStr + 0.15, 0.5]);
  const APX = [-345, -115, 115, 345], APY = -300, LKY = -150;
  const NPA = [130, 160], NPB = [300, -280]; // new holder A→B
  const OLDP = [-300, -280], DKP0 = [-300, 90], DKP1 = [330, 80], PLB = [-20, 60], PLC = [40, 70];

  S.update = (t) => {
    K.cam(S, FX.poseTrack([[T0, { dist: -120, yaw: -5, pitch: 5 }], [t2, { dist: 0, yaw: 3, pitch: 4 }, 'inOutSine'], [tOwn, { dist: 60, yaw: -2, pitch: 5 }, 'inOutSine'],
      [t3 + 0.3, { dist: -40, yaw: -4, pitch: 4 }, 'inOutSine'], [t4, { dist: 50, yaw: 3, pitch: 5 }, 'inOutSine'], [tSame, { dist: -20, yaw: -3, pitch: 4 }, 'inOutSine'],
      [t5 + 0.3, { dist: 40, yaw: 2, pitch: 5 }, 'inOutSine'], [tStr + 0.3, { dist: 60, yaw: -2, pitch: 4 }, 'inOutSine'], [TE, { dist: 30, yaw: 3, pitch: 5 }, 'inOutSine']], t), t, 2402, 0.9);
    S.bd.update(t, 0);
    FX.place(LL.e, { x: 0, y: 0, z: 5 });
    K.pc(SRC, { x: -280, y: 372, z: 30, o: smooth(T0 - 0.3, T0, t) });

    // ---- ① 标题
    const qk = springIn(t, T0 + 0.05, { freq: 2.2, damp: 0.45 });
    K.pc(Q, { x: 0, y: -480, z: lerp(-300, 80, Math.min(1, qk)), s: lerp(1.8, 1, Math.min(1, qk)) + 0.04 * Math.sin(t * 5), rz: -3, o: smooth(T0 - 0.1, T0 + 0.1, t) * (1 - smooth(tOwn - 0.4, tOwn - 0.15, t)) });
    const ek = springIn(t, tOwn - 0.15, { freq: 2.4 });
    const outA = smooth(t3 - 0.4, t3 + 0.2, t);
    K.pc(EQ, { x: 0, y: -480, z: lerp(-200, 80, Math.min(1, ek)), s: lerp(1.5, 1, Math.min(1, ek)), o: smooth(tOwn - 0.2, tOwn - 0.05, t) * (1 - outA) });
    // ---- App 排 + 锁
    APPS.forEach((e, i) => {
      const k = springIn(t, T0 + 0.25 + i * 0.12, { freq: 2.0 });
      const opn = smooth(tLk[i], tLk[i] + 0.25, t);
      K.pc(e, { x: APX[i] * lerp(1, 1.3, outA), y: APY - 220 * outA + 8 * Math.sin(t * 2 + i), z: lerp(-300, 0, Math.min(1, k)) - 600 * outA + 40 * FX.pulse(t, tLk[i], 0.05, 0.3), rx: lerp(25, 0, Math.min(1, k)), o: smooth(T0 + 0.1 + i * 0.12, T0 + 0.35 + i * 0.12, t) * (1 - outA) });
      const L = LOCKS[i];
      L.e.style.setProperty('--c', opn > 0.5 ? C.green : C.yellow);
      L.sh.style.transform = `translateY(${(-22 * opn).toFixed(1)}px) rotate(${(-28 * opn).toFixed(1)}deg)`;
      K.pc(L.e, { x: APX[i] * lerp(1, 1.3, outA), y: LKY - 220 * outA + 8 * Math.sin(t * 2 + i), z: 20 - 600 * outA, s: 1 + 0.15 * FX.pulse(t, tLk[i], 0.05, 0.3), o: smooth(t1 - 0.1 + i * 0.1, t1 + 0.15 + i * 0.1, t) * (1 - outA) });
    });
    const lk = springIn(t, t2 - 0.1, { freq: 2.2 });
    K.pc(LKL, { x: 0, y: -40, z: lerp(-200, 40, Math.min(1, lk)), o: smooth(t2 - 0.2, t2, t) * (1 - smooth(tCode + 0.2, tCode + 0.5, t)) });

    // ---- 新号主：A 位置（底部）→ B 位置（右侧）
    const mv = E.inOutCubic(smooth(t3 - 0.35, t3 + 0.35, t));
    const nx = lerp(NPA[0], NPB[0], mv), ny = lerp(NPA[1], NPB[1], mv);
    const nk = springIn(t, t2 + 0.1, { freq: 2.0 });
    const strK = smooth(tStr - 0.1, tStr + 0.05, t);
    if (NEWL) { const s = strK > 0.5 ? '陌生人' : '新号主'; if (NEWL.textContent !== s) NEWL.textContent = s; NEWL.style.setProperty('--c', strK > 0.5 ? C.orange : C.cyan); }
    K.pc(NEW, { x: nx, y: ny, z: lerp(-300, 30, Math.min(1, nk)), s: 1.05 + 0.15 * FX.pulse(t, tStr, 0.05, 0.4), o: smooth(t2, t2 + 0.25, t) });
    // 短信气泡
    const sk = springIn(t, tCode - 0.15, { freq: 2.4 });
    const sx = nx + lerp(110, -40, mv), sy = ny + lerp(-135, -200, mv);
    K.pc(SMS, { x: sx, y: sy, z: lerp(-100, 90, Math.min(1, sk)), s: lerp(1.6, 1, Math.min(1, sk)), o: smooth(tCode - 0.2, tCode - 0.05, t) * (1 - smooth(t4 - 0.3, t4, t)) });
    // 电流：短信 → 四把锁
    APPS.forEach((_, i) => {
      const t0 = tLk[i] - 0.35, u = smooth(t0, tLk[i], t);
      const x0 = sx - 120, y0 = sy - 30, x1 = APX[i], y1 = LKY + 40;
      const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${((x0 + x1) / 2).toFixed(1)} ${(y0 - 40).toFixed(1)} ${x1} ${y1}`;
      ZL[i].p.setAttribute('d', d); ZL[i].p.setAttribute('stroke-dashoffset', (-t * 80).toFixed(1));
      ZL[i].p.style.opacity = (smooth(t0, t0 + 0.1, t) * (1 - smooth(t3 - 0.6, t3 - 0.3, t)) * 0.8).toFixed(3);
      const px = lerp(x0, x1, u), py = lerp(y0, y1, u) - 40 * Math.sin(u * Math.PI) * 0.5;
      K.pc(ZAP[i], { x: px, y: py, z: 60, o: (u > 0 && u < 1) ? 1 : 0 });
    });

    // ---- ③ 号码牌（钥匙）
    const pk = springIn(t, t3 + 0.15, { freq: 2.2 });
    // 位置：B 在新号主下方 → C（s2_04）居中两人之间 → D 转手回到新号主 → 插锁
    const toC = E.inOutCubic(smooth(t4 - 0.1, t4 + 0.5, t));
    const toNew = E.inOutCubic(smooth(tTurn - 0.15, tTurn + 0.45, t));
    const toLock = E.inOutCubic(smooth(tKey + 0.2, tStr - 0.05, t));
    const dmv = E.inOutCubic(smooth(tTurn + 0.2, tKey + 0.35, t));
    const DKP = [lerp(DKP0[0], DKP1[0], dmv), lerp(DKP0[1], DKP1[1], dmv) - 80 * Math.sin(dmv * Math.PI)];
    const LKX = DKP[0] - 140, LKY2 = DKP[1] + 20;
    let px = lerp(lerp(PLB[0], PLC[0], toC), 190, toNew), py = lerp(lerp(PLB[1], PLC[1], toC), 0, toNew) - 50 * Math.sin(toNew * Math.PI);
    let ps = lerp(lerp(1.1, 0.8, toC), 0.85, toNew), prz = 0;
    // 插进网盘锁（锁在网盘左侧，钥匙齿朝右插入）
    px = lerp(px, LKX - 245, toLock); py = lerp(py, LKY2 + 22, toLock); ps = lerp(ps, 0.8, toLock);
    K.pc(PLATE, { x: px, y: py + 6 * Math.sin(t * 2.4), z: lerp(-250, 70, Math.min(1, pk)), s: ps * lerp(1.5, 1, Math.min(1, pk)) + 0.08 * FX.pulse(t, tTurn + 0.3, 0.05, 0.3), rz: prz, o: smooth(t3 + 0.1, t3 + 0.3, t) });
    // 箭头：号码牌 → 新号主手机（s2_03）
    const ak = smooth(tHold - 0.1, tHold + 0.35, t) * (1 - smooth(t4 - 0.3, t4, t));
    const ax0 = PLB[0] + 160, ay0 = PLB[1] - 45, ax1 = NPB[0] + 45, ay1 = NPB[1] + 75;
    ARR.p.setAttribute('d', `M ${ax0} ${ay0} Q ${ax0 + 70} ${(ay0 + ay1) / 2} ${ax1} ${ay1}`); ARR.draw(ak);
    ARRH.p.setAttribute('d', `M ${ax1 - 26} ${ay1 + 22} L ${ax1} ${ay1} L ${ax1 + 26} ${ay1 + 22}`); ARRH.draw(smooth(0.85, 1, ak)); ARR.p.style.opacity = ak > 0.001 ? 1 : 0;
    const ok = springIn(t, tHold - 0.15, { freq: 2.2 });
    K.pc(OKL, { x: 0, y: 270, z: lerp(-200, 80, Math.min(1, ok)), s: lerp(1.4, 1, Math.min(1, ok)), o: smooth(tHold - 0.2, tHold - 0.05, t) * (1 - smooth(t4 - 0.25, t4 - 0.05, t)) });

    // ---- ④ 前任机主 / 照片 / ≠
    const ok4 = springIn(t, t4 - 0.1, { freq: 1.8 });
    const dimOld = lerp(0.62, 0.3, smooth(tTurn, tTurn + 0.4, t));
    K.pc(OLD, { x: OLDP[0], y: OLDP[1], z: lerp(-400, 0, Math.min(1, ok4)), s: 1.05, o: smooth(t4 - 0.2, t4 + 0.2, t) * dimOld });
    const tk = springIn(t, tYrs - 0.15, { freq: 2.4 });
    K.pc(TOLD, { x: OLDP[0], y: -500, z: lerp(-200, 60, Math.min(1, tk)), s: lerp(1.5, 1, Math.min(1, tk)), o: smooth(tYrs - 0.2, tYrs - 0.05, t) });
    K.pc(TNOW, { x: NPB[0], y: -500, z: 60, o: smooth(tYrs + 0.15, tYrs + 0.35, t) });
    const dk = springIn(t, tYrs + 0.3, { freq: 2.0 });
    K.pc(DISK, { x: DKP[0], y: DKP[1], z: lerp(-300, 0, Math.min(1, dk)), s: 1 + 0.06 * FX.pulse(t, tPic, 0.05, 0.3), o: smooth(tYrs + 0.2, tYrs + 0.45, t) });
    const opD = smooth(tStr - 0.15, tStr + 0.1, t);
    DLK.style.setProperty('--c', opD > 0.5 ? C.green : C.yellow);
    DSH.style.transform = `translateY(${(-22 * opD).toFixed(1)}px) rotate(${(-28 * opD).toFixed(1)}deg)`;
    K.pc(DLK, { x: LKX, y: LKY2, z: 20, s: 0.85 + 0.2 * FX.pulse(t, tStr, 0.05, 0.3), o: smooth(tYrs + 0.4, tYrs + 0.6, t) });
    // 照片：从前任机主手里飞进网盘；结尾锁开后飞向陌生人
    PHS.forEach((p, i) => {
      const t0 = tPic - 0.5 + i * 0.22, u = E.inOutCubic(smooth(t0, t0 + 0.55, t));
      const x0 = OLDP[0] + 60, y0 = OLDP[1] + 20;
      const xs = DKP[0] - 55 + i * 55, ys = DKP[1] - 30 - 18 * (i % 2);
      let x = lerp(x0, xs, u), y = lerp(y0, ys, u) - 60 * Math.sin(u * Math.PI);
      const v = E.outCubic(smooth(tStr + 0.05 + i * 0.12, tStr + 0.6 + i * 0.12, t));
      x = lerp(x, NPB[0] - 280 + i * 80, v); y = lerp(y, NPB[1] - 80 + 12 * i, v) - 80 * Math.sin(v * Math.PI);
      K.pc(p, { x, y, z: 80 + 40 * v, rz: -10 + i * 10 + 20 * Math.sin(u * Math.PI), s: lerp(0.8, 1, u), o: smooth(t0 - 0.05, t0 + 0.05, t) });
    });
    K.pc(UPL, { x: DKP[0] - 20, y: DKP[1] + 112, z: 60, o: smooth(tPic - 0.2, tPic, t) * (1 - smooth(t5 - 0.3, t5, t)) });
    const qk2 = springIn(t, tSame - 0.6, { freq: 2.4, damp: 0.45 });
    K.pc(NEQ, { x: 0, y: -290, z: lerp(-300, 120, Math.min(1, qk2)), s: lerp(2, 1, Math.min(1, qk2)) + 0.05 * Math.sin(t * 6), o: smooth(tSame - 0.7, tSame - 0.5, t) * (1 - smooth(tTurn - 0.3, tTurn, t)) });
    const nok = springIn(t, w('s2_04', '证明不了') - 0.1, { freq: 2.2 });
    K.pc(NOL, { x: 0, y: 262, z: lerp(-200, 80, Math.min(1, nok)), s: lerp(1.4, 1, Math.min(1, nok)), o: smooth(t4 - 0.15, t4 + 0.05, t) * (1 - smooth(t5 - 0.25, t5 - 0.05, t)) });
    // 绑定线：前任机主 ↔ 号码牌（s2_04 出现，s2_05「转手」断开）
    const bx0 = OLDP[0] + 70, by0 = OLDP[1] + 60, bx1 = px - 200, by1 = py;
    BIND.p.setAttribute('d', `M ${bx0} ${by0} Q ${(bx0 + bx1) / 2} ${by1 - 10} ${bx1.toFixed(1)} ${by1.toFixed(1)}`);
    BIND.p.setAttribute('stroke-dashoffset', (-t * 50).toFixed(1));
    BIND.p.style.opacity = (smooth(t4 + 0.4, t4 + 0.7, t) * (1 - smooth(tTurn - 0.05, tTurn + 0.1, t)) * 0.9).toFixed(3);
    const ck = springIn(t, tTurn - 0.1, { freq: 2.6 });
    K.pc(CUT, { x: -190, y: -50, z: 100, s: lerp(1.8, 1, Math.min(1, ck)), o: smooth(tTurn - 0.15, tTurn, t) * (1 - smooth(tKey + 0.1, tKey + 0.35, t)) });
    K.pc(TRN, { x: 30, y: -120, z: 90, s: 1 + 0.06 * FX.pulse(t, tTurn, 0.05, 0.3), o: smooth(tTurn - 0.15, tTurn, t) * (1 - smooth(tKey + 0.1, tKey + 0.35, t)) });
    const fk = springIn(t, tKey - 0.1, { freq: 2.2, damp: 0.45 });
    K.pc(FIN, { x: -20, y: 215, z: lerp(-200, 100, Math.min(1, fk)), s: lerp(1.6, 1, Math.min(1, fk)), rz: -2, o: smooth(tKey - 0.15, tKey, t) });
  };
});
