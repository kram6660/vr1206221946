// cases（s3_01–s3_07）：三个真实案例卡依次弹出。
// s3_01 三张「案例 01/02/03」卷宗卡从景深飞入叠成一摞，红章「真实案例」；
// s3_02 卷宗 1 展开成大卡，另两张缩成顶部进度胶囊（① 音乐账号 / ② 免密支付 / ③ 旧号转手）。
//   卡 1：「2025年10月」+ 黄色钥匙号码牌「新号 138 **** 8899」+ 红色音符方块「网易云音乐」（挂锁）；
//   s3_03 绿边短信「验证码 482913」电流飞向锁，锁开，下方弹出账号主页「✓ 登录成功」「已故歌手 李玟 · 认证账号」（只用文字+认证徽章，不画头像）；角标「澎湃 · 2025-10-11」。
// s3_04 横移到卡 2：「广州 · 齐女士」，灰号码牌被盖红章「已注销」，黄标「2年后」；红支付方块+「免密支付」，红 ¥ 数字跳到「−¥6500多元」；
//   s3_05 对比条：红长条「被扣 6500多」vs 绿小条 + 小绿章「赔200」；角标「人民日报 · 2026-10-03」。
// s3_06 横移到卡 3：「陕西 · 郭先生」，天蓝银行卡 → 红虚线 ¥ 流向橙色「哈啰」方块，红数「−¥800多元」；
//   s3_07 灰紫「妻子」手里灰号码牌盖「停用」，沿弧线飞到青色小人「未成年人」手边，红标「旧号 → 被接手」；角标「华商报 · 2026-07-15」。
K.def('cases', { acc: K.C.red, acc2: K.C.yellow, bg: '#07050c' }, (S, K) => {
  const { C, a, b, w, lerp, smooth, E, springIn, el, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 3703, { floorY: 680 });
  el('style', null, document.head, `
.cs-card{position:absolute;width:900px;height:840px;border-radius:44px;border:5px solid var(--c);background:linear-gradient(180deg,rgba(14,16,28,.97),rgba(6,7,13,.97));box-sizing:border-box;
 box-shadow:0 0 44px color-mix(in srgb,var(--c) 38%,transparent),inset 0 0 40px color-mix(in srgb,var(--c) 8%,transparent);transform-style:flat}
.cs-card>*{position:absolute;left:0;top:0}
.cs-no{padding:6px 24px;border-radius:16px;background:var(--c);font:900 40px/1.2 ${CJK};color:#06070c;white-space:nowrap}
.cs-hr{width:820px;height:3px;background:linear-gradient(90deg,transparent,color-mix(in srgb,var(--c) 60%,transparent),transparent)}
.cs-pl{display:flex;align-items:center;gap:8px;padding:10px 12px 10px 16px;border-radius:22px;border:5px solid ${C.yellow};background:rgba(22,20,2,.96);box-shadow:0 0 26px rgba(228,221,14,.45);white-space:nowrap}
.cs-pl i{font-style:normal;padding:2px 12px;border-radius:12px;background:var(--pc,${C.cyan});font:900 34px/1.2 ${CJK};color:#06070c}
.cs-pl span{font:900 44px/1.1 ${MONO};color:${C.yellow};text-shadow:0 0 10px rgba(228,221,14,.5)}
.cs-pl svg{display:block;overflow:visible}
.cs-pl.off{border-color:#7d8492;background:rgba(24,26,32,.96);box-shadow:none}
.cs-pl.off span{color:#9aa1ad;text-shadow:none}
.cs-app{width:190px;height:170px;border-radius:30px;border:5px solid var(--c);background:linear-gradient(180deg,color-mix(in srgb,var(--c) 18%,#080c16),#060910);box-shadow:0 0 24px color-mix(in srgb,var(--c) 45%,transparent);box-sizing:border-box}
.cs-app .ic{position:absolute;left:0;right:0;top:14px;height:84px;display:flex;align-items:center;justify-content:center;font:900 70px/1 ${CJK};color:var(--c);text-shadow:0 0 12px var(--c)}
.cs-app .nm{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:900 36px/1.2 ${CJK};color:#eef2f6;white-space:nowrap}
.cs-sms{padding:12px 24px;border-radius:24px 24px 24px 6px;background:rgba(4,14,8,.96);border:4px solid ${C.green};box-shadow:0 0 22px rgba(62,240,138,.45);white-space:nowrap}
.cs-sms span{font:900 36px/1.2 ${CJK};color:#bff5d4}
.cs-sms b{font:900 44px/1.2 ${MONO};color:${C.green};margin-left:12px;letter-spacing:2px}
.cs-prof{width:820px;height:280px;border-radius:30px;border:4px solid ${C.green};background:rgba(4,12,9,.96);box-sizing:border-box;box-shadow:0 0 30px rgba(62,240,138,.3)}
.cs-prof .ok{position:absolute;left:30px;top:20px;font:900 40px/1.2 ${CJK};color:${C.green};white-space:nowrap}
.cs-prof .pg{position:absolute;right:30px;top:24px;font:800 34px/1.2 ${CJK};color:#8d97a6;white-space:nowrap}
.cs-prof .row{position:absolute;left:30px;top:96px;display:flex;align-items:center;gap:22px;white-space:nowrap}
.cs-prof .vb{width:96px;height:96px;flex:none}
.cs-prof .nm{font:900 46px/1.2 ${CJK};color:#f2f4f7;padding:8px 18px;border-radius:16px;background:rgba(3,5,10,.9);border:3px solid ${C.orange}}
.cs-prof .nm em{font-style:normal;color:${C.orange}}
.cs-prof .tg{position:absolute;left:30px;top:218px;display:flex;gap:16px}
.cs-prof .tg s{text-decoration:none;padding:4px 18px;border-radius:14px;border:3px solid #3b4a44;font:800 34px/1.2 ${CJK};color:#b9c7c0;white-space:nowrap}
.cs-stamp{padding:6px 22px;border-radius:12px;border:6px solid ${C.red};font:900 52px/1.15 ${CJK};color:${C.red};background:rgba(30,4,10,.85);white-space:nowrap;text-shadow:0 0 10px rgba(255,59,92,.6);box-shadow:0 0 20px rgba(255,59,92,.45)}
.cs-num{font:900 92px/1 ${MONO};color:${C.red};white-space:nowrap;text-shadow:0 0 14px rgba(255,59,92,.65)}
.cs-num em{font:900 64px/1 ${CJK};font-style:normal}
.cs-bt{font:900 38px/1.2 ${CJK};color:#dfe4ea;white-space:nowrap}
.cs-bar{height:44px;border-radius:12px}
.cs-bank{width:330px;height:200px;border-radius:24px;border:5px solid ${C.sky};background:linear-gradient(135deg,#0c2a44,#07121f);box-sizing:border-box;box-shadow:0 0 26px rgba(79,195,247,.4)}
.cs-bank .ch{position:absolute;left:28px;top:40px;width:62px;height:46px;border-radius:9px;background:linear-gradient(135deg,#e6a047,#8a5a1c)}
.cs-bank .t{position:absolute;left:28px;bottom:22px;font:900 40px/1.2 ${CJK};color:#e8f4fb;white-space:nowrap}
.cs-bank .n{position:absolute;right:26px;top:44px;font:900 34px/1.2 ${MONO};color:${C.sky};white-space:nowrap}
.cs-cover{position:absolute;width:560px;height:360px;border-radius:34px;border:5px solid var(--c);background:linear-gradient(160deg,color-mix(in srgb,var(--c) 22%,#0a0c16),#06070d);box-sizing:border-box;
 box-shadow:0 0 34px color-mix(in srgb,var(--c) 40%,transparent),0 30px 60px rgba(0,0,0,.6);transform-style:flat}
.cs-cover .tab{position:absolute;left:36px;top:-34px;width:200px;height:40px;border-radius:16px 16px 0 0;background:var(--c)}
.cs-cover .k{position:absolute;left:0;right:0;top:110px;text-align:center;font:900 92px/1.2 ${CJK};color:var(--c);text-shadow:0 0 16px color-mix(in srgb,var(--c) 60%,transparent);white-space:nowrap}
.cs-chip{position:absolute;padding:6px 20px;border-radius:30px;border:3px solid #39404e;background:rgba(3,5,10,.92);font:900 36px/1.2 ${CJK};color:#8b93a1;white-space:nowrap;transform-style:flat}
.cs-chip.on{border-color:var(--c);color:#06070c;background:var(--c);box-shadow:0 0 24px var(--c)}
.cs-chip.ok{border-color:var(--c);color:var(--c)}
.cs-zap{width:22px;height:22px;border-radius:50%;background:${C.green};box-shadow:0 0 16px ${C.green},0 0 30px ${C.green}}
.cs-coin{width:58px;height:58px;border-radius:50%;border:5px solid ${C.red};background:radial-gradient(circle at 35% 35%,#5a0d1c,#200309);font:900 34px/48px ${MONO};color:${C.red};text-align:center;box-sizing:border-box;box-shadow:0 0 12px rgba(255,59,92,.55)}
`);
  // ---------- 小构件
  const keySVG = (c = C.yellow) => `<svg width="92" height="50" viewBox="0 0 124 64"><g fill="${c}"><rect x="0" y="22" width="120" height="16" rx="5"/><rect x="58" y="36" width="14" height="22" rx="3"/><rect x="84" y="36" width="12" height="16" rx="3"/><rect x="104" y="36" width="16" height="26" rx="3"/></g></svg>`;
  const lockSVG = `<svg width="80" height="96" viewBox="0 0 80 96" style="overflow:visible"><path class="sh" d="M18 44 V28 A22 22 0 0 1 62 28 V44" fill="none" stroke-width="10" stroke-linecap="round"/><rect class="bd" x="4" y="40" width="72" height="54" rx="12"/><circle cx="40" cy="66" r="8" fill="#06070c"/></svg>`;
  const VB = `<svg class="vb" viewBox="0 0 96 96"><path d="M48 4 L58 14 L72 12 L76 26 L90 32 L86 46 L92 60 L80 68 L78 82 L64 82 L54 92 L42 86 L28 90 L22 78 L8 72 L12 58 L4 46 L14 36 L14 22 L28 20 L36 8 Z" fill="${C.orange}" style="filter:drop-shadow(0 0 8px ${C.orange})"/><path d="M30 50 L43 63 L67 36" fill="none" stroke="#06070c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const BIKE = `<svg width="96" height="70" viewBox="0 0 96 70"><g fill="none" stroke="${C.orange}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="48" r="17"/><circle cx="76" cy="48" r="17"/><path d="M20 48 L38 20 H62 L76 48 M38 20 L50 48 L62 20 M30 12 H44 M62 20 L58 8 H68"/></g></svg>`;
  // 局部定位：子元素以中心点放在卡内 (x,y)
  const L = (e, x, y, o = 1, s = 1, r = 0) => { e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${s.toFixed(3)}) rotate(${r.toFixed(2)}deg)`; e.style.opacity = clamp(o, 0, 1).toFixed(3); };
  const pop = (t, t0, f = 2.4, d = 0.55) => Math.min(1.15, springIn(t, t0, { freq: f, damp: d }));
  const PL = (p, tag, tc, off) => { const e = el('div', 'cs-pl' + (off ? ' off' : ''), p, `<i style="--pc:${tc}">${tag}</i><span>138 **** 8899</span>${keySVG(off ? '#8f96a3' : C.yellow)}`); return e; };
  const APP = (p, c, ic, nm) => { const e = el('div', 'cs-app', p, `<div class="ic">${ic}</div><div class="nm">${nm}</div>`); e.style.setProperty('--c', c); return e; };
  const card = (c) => { const e = el('div', 'cs-card', S.world); e.style.setProperty('--c', c); e.svg = el('div', null, e, `<svg width="900" height="840" viewBox="0 0 900 840" style="overflow:visible"></svg>`).firstChild; return e; };
  const path = (cd, c, wd, dash) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', c); p.setAttribute('stroke-width', wd); p.setAttribute('stroke-linecap', 'round'); if (dash) p.setAttribute('stroke-dasharray', dash); p.style.filter = `drop-shadow(0 0 6px ${c})`; cd.svg.appendChild(p); return p; };
  const head = (cd, no, c, txt, tc) => { const n = el('div', 'cs-no', cd, no); const l = K.lb(cd, tc, txt); l.style.fontSize = '40px'; const hr = el('div', 'cs-hr', cd); return [n, l, hr]; };

  // ---------- 开场卷宗
  const CCOL = [C.sky, C.red, C.orange];
  const COV = CCOL.map((c, i) => { const e = el('div', 'cs-cover', S.world, `<div class="tab"></div><div class="k">案例 0${i + 1}</div>`); e.style.setProperty('--c', c); return e; });
  const STAMP0 = el('div', 'cs-stamp', S.world, '真实案例'); STAMP0.style.fontSize = '76px'; STAMP0.style.position = 'absolute'; STAMP0.style.transformStyle = 'flat';
  const CHIPS = [['① 音乐账号', C.sky], ['② 免密支付', C.red], ['③ 旧号转手', C.orange]].map(([s, c]) => { const e = el('div', 'cs-chip', S.world, s); e.style.setProperty('--c', c); return e; });

  // ---------- 卡 1
  const C1 = card(C.sky);
  const H1 = head(C1, '案例 01', C.sky, '2025年10月', C.sky);
  const P1 = PL(C1, '新号', C.cyan);
  const MU = APP(C1, C.red, '♪', '音乐App');
  const MUN = K.lb(C1, C.red, '网易云音乐');
  const LK1 = el('div', null, C1, lockSVG); const LK1s = LK1.querySelector('.sh'), LK1b = LK1.querySelector('.bd');
  const SMS1 = el('div', 'cs-sms', C1, '<span>验证码</span><b>482913</b>');
  const ZP1 = path(C1, C.green, 5, '12 12');
  const ZAPS = [0, 1, 2].map(() => el('div', 'cs-zap', C1));
  const NET = K.person(C1, C.cyan, '网友', true);
  const PROF = el('div', 'cs-prof', C1, `<div class="ok">✓ 登录成功</div><div class="pg">账号主页</div><div class="row">${VB}<div class="nm"><em>已故歌手</em> 李玟 · 认证账号</div></div><div class="tg"><s>歌单</s><s>粉丝</s><s>私信</s><s>动态</s></div>`);
  const PROFrow = PROF.querySelector('.row'), PROFtg = PROF.querySelector('.tg');
  const SR1 = K.src(C1, '澎湃 · 2025-10-11'); SR1.style.fontSize = '30px';

  // ---------- 卡 2
  const C2 = card(C.red);
  const H2 = head(C2, '案例 02', C.red, '广州 · 齐女士', C.pink);
  const QI = K.person(C2, C.purple, '齐女士', true);
  const P2 = PL(C2, '旧号', '#9aa1ad', true);
  const ST2 = el('div', 'cs-stamp', C2, '已注销');
  const Y2 = K.lb(C2, C.yellow, '2年后'); Y2.style.fontSize = '46px';
  const AR2 = path(C2, C.yellow, 5, '10 10');
  const PAY = APP(C2, C.red, '¥', '支付');
  const MM = K.lb(C2, C.red, '免密支付');
  const N2 = el('div', 'cs-num', C2, '');
  const BT1 = el('div', 'cs-bt', C2, '被扣'), BT2 = el('div', 'cs-bt', C2, '赔偿');
  const BR1 = el('div', 'cs-bar', C2), BR2 = el('div', 'cs-bar', C2);
  BR1.style.cssText += `;width:520px;background:linear-gradient(90deg,#7a0f22,${C.red});box-shadow:0 0 18px rgba(255,59,92,.5);transform-origin:0 50%`;
  BR2.style.cssText += `;width:${Math.max(16, 520 * 200 / 6500).toFixed(0)}px;background:${C.green};box-shadow:0 0 14px rgba(62,240,138,.6)`;
  const V1 = el('div', 'cs-bt', C2, '6500多'); V1.style.color = C.red;
  const PEI = K.lb(C2, C.green, '赔200'); PEI.style.fontSize = '36px';
  const ONLY = el('div', 'cs-bt', C2, '平台只愿'); ONLY.style.color = '#9aa1ad';
  const SR2 = K.src(C2, '人民日报 · 2026-10-03'); SR2.style.fontSize = '30px';

  // ---------- 卡 3
  const C3 = card(C.orange);
  const H3 = head(C3, '案例 03', C.orange, '陕西 · 郭先生', C.sky);
  const GUO = K.person(C3, C.sky, '郭先生');
  const HL = APP(C3, C.orange, BIKE, '哈啰');
  const BANK = el('div', 'cs-bank', C3, '<div class="ch"></div><div class="n">**** 66</div><div class="t">银行卡</div>');
  const AR3 = path(C3, C.red, 5, '14 12');
  const COINS = [0, 1, 2, 3].map(() => el('div', 'cs-coin', C3, '¥'));
  const N3 = el('div', 'cs-num', C3, ''); N3.style.fontSize = '84px';
  const WIFE = K.person(C3, C.purple, '妻子');
  const MINOR = K.person(C3, C.cyan, '未成年人', true);
  const P3 = el('div', 'cs-pl off', C3, `<i style="--pc:#9aa1ad">旧号</i><span style="font-size:40px">138 ****</span>${keySVG('#8f96a3')}`);
  const ST3 = el('div', 'cs-stamp', C3, '停用'); ST3.style.fontSize = '40px';
  const ARC3 = path(C3, C.yellow, 5, '10 12');
  const JS = K.lb(C3, C.red, '旧号 → 被接手'); JS.style.fontSize = '42px';
  const SR3 = K.src(C3, '华商报 · 2026-07-15'); SR3.style.fontSize = '30px';

  // ---------- 时间
  const T0 = a('s3_01') - 0.35, TE = a('s3_08') - 0.35;
  const t1 = a('s3_01'), tDz = w('s3_01', '段子');
  const t2 = a('s3_02'), tDate = w('s3_02', '2025年10月'), tNew = w('s3_02', '新办的号'), tWy = w('s3_02', '网易云音乐');
  const t3 = a('s3_03'), tYz = w('s3_03', '验证码'), tDl = w('s3_03', '直接登进'), tLw = w('s3_03', '李玟'), tZh = w('s3_03', '账号');
  const t4 = a('s3_04'), tGz = w('s3_04', '广州'), tZx = w('s3_04', '注销'), t2n = w('s3_04', '2年后'), tMm = w('s3_04', '免密支付'), t65 = w('s3_04', '6500多元'), b4 = b('s3_04');
  const t5 = a('s3_05'), tPei = w('s3_05', '赔200');
  const t6 = a('s3_06'), tSx = w('s3_06', '陕西'), tYhk = w('s3_06', '银行卡'), tHl = w('s3_06', '哈啰'), t800 = w('s3_06', '800多元');
  const t7 = a('s3_07'), tQz = w('s3_07', '妻子'), tTy = w('s3_07', '停用'), tWcn = w('s3_07', '未成年人'), tJs = w('s3_07', '接手');
  const tOpen = t2 - 0.3;          // 卷宗 1 展开
  const tS2 = t4 - 0.35, tS3 = t6 - 0.35;   // 横移换卡
  K.HITS.push([t1 + 0.25, 0.3], [tOpen + 0.3, 0.2], [tDl + 0.2, 0.25], [tLw, 0.2], [tZx + 0.1, 0.3], [t65 + 0.3, 0.25], [tPei + 0.1, 0.2], [t800 + 0.2, 0.25], [tJs + 0.15, 0.25]);
  const slot = (t) => E.inOutCubic(smooth(tS2, tS2 + 0.6, t)) + E.inOutCubic(smooth(tS3, tS3 + 0.6, t));
  const CARDS = [C1, C2, C3];
  const CY = -80;

  S.update = (t) => {
    K.cam(S, FX.poseTrack([[T0, { dist: -90, yaw: -5, pitch: 4 }], [tOpen, { dist: -20, yaw: 3, pitch: 5 }, 'inOutSine'], [tWy, { dist: 10, yaw: -3, pitch: 4 }, 'inOutSine'],
      [tLw, { dist: 50, yaw: 2, pitch: 6 }, 'inOutSine'], [tS2 + 0.3, { dist: -10, yaw: -3, pitch: 4 }, 'inOutCubic'], [t65 + 0.4, { dist: 45, yaw: 3, pitch: 5 }, 'inOutSine'],
      [tPei + 0.3, { dist: 25, yaw: -2, pitch: 4 }, 'inOutSine'], [tS3 + 0.3, { dist: -15, yaw: 3, pitch: 5 }, 'inOutCubic'], [t800 + 0.3, { dist: 35, yaw: -2, pitch: 4 }, 'inOutSine'],
      [tJs + 0.3, { dist: 55, yaw: 2, pitch: 6 }, 'inOutSine'], [TE, { dist: 30, yaw: 0, pitch: 4 }, 'inOutSine']], t), t, 3703, 0.8);
    S.bd.update(t, 0);

    // ===== 开场卷宗
    const open = E.inOutCubic(smooth(tOpen, tOpen + 0.5, t));
    COV.forEach((e, i) => {
      const k = Math.min(1, springIn(t, T0 - 1 + i * 0.15, { freq: 1.8 }));
      const bx = (i - 1) * 60, by = CY - 40 + (i - 1) * 70, rz = (i - 1) * -6;
      let x = bx, y = by, s = lerp(0.5, 1, k), o = smooth(T0 - 1 + i * 0.15, T0 - 0.8 + i * 0.15, t), z = lerp(-700, (2 - i) * 30, k);
      if (i === 0) { s *= lerp(1, 1.6, open); o *= 1 - smooth(0.2, 0.7, open); x = lerp(bx, 0, open); y = lerp(by, CY, open); }
      else { x = lerp(bx, (i - 1) * 320, open); y = lerp(by, -548, open); s *= lerp(1, 0.3, open); o *= 1 - smooth(0.4, 0.9, open); }
      K.pc(e, { x, y: y + 5 * Math.sin(t * 2 + i), z, s, rz: lerp(rz, 0, open), o });
    });
    const sk = springIn(t, t1 + 0.1, { freq: 2.6, damp: 0.5 });
    K.pc(STAMP0, { x: 120, y: CY + 170, z: 120, s: lerp(2.2, 1, Math.min(1, sk)), rz: -10, o: smooth(t1 + 0.05, t1 + 0.15, t) * (1 - smooth(tOpen, tOpen + 0.25, t)) });

    // ===== 顶部进度胶囊
    const cur = t < tS2 + 0.3 ? 0 : t < tS3 + 0.3 ? 1 : 2;
    CHIPS.forEach((e, i) => {
      const k = Math.min(1, springIn(t, tOpen + 0.25 + i * 0.08, { freq: 2.2 }));
      const cls = 'cs-chip' + (i === cur ? ' on' : i < cur ? ' ok' : '');
      if (e.className !== cls) e.className = cls;
      const pu = FX.pulse(t, i === 1 ? tS2 + 0.3 : i === 2 ? tS3 + 0.3 : tOpen + 0.3, 0.05, 0.3);
      K.pc(e, { x: (i - 1) * 330, y: -548, z: 40, s: lerp(0.5, 1, k) * (1 + 0.1 * pu), o: smooth(tOpen + 0.2, tOpen + 0.4, t) });
    });

    // ===== 三张卡横移
    const sl = slot(t);
    CARDS.forEach((e, i) => {
      const d = i - sl, ad = Math.abs(d);
      let s = 1, o = 1 - smooth(0.55, 0.95, ad), z = -380 * Math.min(1, ad);
      if (i === 0) { const k = Math.min(1.1, springIn(t, tOpen + 0.1, { freq: 2.0, damp: 0.6 })); s = lerp(0.6, 1, k); o *= smooth(tOpen + 0.05, tOpen + 0.3, t); z += lerp(-200, 0, Math.min(1, k)); }
      else o *= ad < 0.999 ? 1 : 0;
      e.style.display = o < 0.002 ? 'none' : '';
      if (o >= 0.002) K.pc(e, { x: d * 1150, y: CY + 4 * Math.sin(t * 1.7 + i), z, s, ry: -d * 32, o });
    });

    // ===== 卡 1
    if (sl < 1) {
      H1.forEach((e, j) => L(e, [130, 700, 450][j], [60, 60, 112][j], smooth(tOpen + 0.2, tOpen + 0.45, t)));
      L(H1[1], 700, 60, smooth(tDate - 0.15, tDate, t), lerp(1.4, 1, Math.min(1, pop(t, tDate - 0.1))));
      const tP1 = Math.min(tNew - 0.15, t2 + 0.6);
      const pk = pop(t, tP1);
      L(P1, 310, 200, smooth(tP1 - 0.05, tP1 + 0.15, t), lerp(0.5, 1, Math.min(1, pk)) * (1 + 0.05 * FX.pulse(t, tYz, 0.05, 0.3)));
      const mk = pop(t, tWy - 0.15, 2.2);
      L(MU, 740, 215, smooth(tWy - 0.2, tWy, t), lerp(0.4, 1, Math.min(1, mk)), 3 * Math.sin(t * 1.6));
      L(MUN, 740, 345, smooth(tWy, tWy + 0.15, t), lerp(1.3, 1, Math.min(1, pop(t, tWy))));
      // 锁：红 → 绿开
      const opened = t >= tDl;
      const lc = opened ? C.green : C.red;
      LK1s.setAttribute('stroke', lc); LK1b.setAttribute('fill', lc);
      LK1s.style.transformOrigin = '62px 44px';
      LK1s.style.transform = `translateY(${(-12 * smooth(tDl, tDl + 0.2, t)).toFixed(1)}px) rotate(${(-28 * smooth(tDl, tDl + 0.25, t)).toFixed(1)}deg)`;
      LK1.style.filter = `drop-shadow(0 0 ${(6 + 18 * FX.pulse(t, tDl, 0.05, 0.35)).toFixed(1)}px ${lc})`;
      L(LK1, 740, 418, smooth(tWy + 0.1, tWy + 0.3, t), 0.75 * (1 + 0.3 * FX.pulse(t, tDl, 0.05, 0.35)));
      const sm = pop(t, tYz - 0.1, 2.6);
      L(SMS1, 300, 330, smooth(tYz - 0.15, tYz, t), lerp(0.4, 1, Math.min(1, sm)), lerp(-8, 0, Math.min(1, sm)));
      // 电流：短信 → 锁
      const zk = smooth(tYz + 0.15, tDl, t);
      ZP1.setAttribute('d', 'M 520 330 Q 620 420 700 418');
      ZP1.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1));
      ZP1.style.opacity = (smooth(tYz + 0.1, tYz + 0.25, t) * (1 - smooth(tDl + 0.5, tDl + 0.8, t))).toFixed(3);
      ZAPS.forEach((z, j) => {
        const u = ((t - tYz) * 1.3 + j / 3) % 1;
        const x = (1 - u) * (1 - u) * 520 + 2 * u * (1 - u) * 620 + u * u * 700, y = (1 - u) * (1 - u) * 330 + 2 * u * (1 - u) * 420 + u * u * 418;
        L(z, x, y, t > tYz + 0.15 && t < tDl + 0.4 ? 1 : 0);
      });
      // 账号主页
      const prk = pop(t, tDl - 0.05, 2.0, 0.6);
      L(PROF, 450, 630, smooth(tDl - 0.1, tDl + 0.1, t), lerp(0.6, 1, Math.min(1, prk)));
      const nek = Math.min(1, pop(t, t2 + 0.1, 2.0));
      L(NET, 450, 600, smooth(t2, t2 + 0.2, t) * (1 - smooth(tDl - 0.2, tDl, t)), lerp(0.5, 1, nek) * (1 - 0.3 * smooth(tDl - 0.2, tDl, t)));
      const nk = Math.min(1, pop(t, tLw - 0.25, 2.6));
      PROFrow.style.opacity = smooth(tLw - 0.3, tLw - 0.1, t).toFixed(3);
      PROFrow.style.transform = `scale(${lerp(1.25, 1, nk).toFixed(3)})`; PROFrow.style.transformOrigin = '0 50%';
      PROFtg.style.opacity = smooth(tZh, tZh + 0.25, t).toFixed(3);
      L(SR1, 690, 795, smooth(t2 + 0.3, t2 + 0.6, t));
    }

    // ===== 卡 2
    if (sl > 0.05 && sl < 2) {
      const T = tS2 + 0.3;
      H2.forEach((e, j) => L(e, [130, 690, 450][j], [60, 60, 112][j], smooth(T - 0.3, T, t)));
      L(H2[1], 690, 60, smooth(tGz - 0.15, tGz, t), lerp(1.4, 1, Math.min(1, pop(t, tGz - 0.1))));
      L(P2, 300, 200, smooth(T - 0.2, T, t), 1);
      const zk = pop(t, tZx - 0.05, 2.8, 0.5);
      L(ST2, 400, 200, smooth(tZx - 0.1, tZx, t), lerp(2.2, 1, Math.min(1, zk)), -10);
      AR2.setAttribute('d', 'M 600 200 L 650 200'); AR2.setAttribute('stroke-dashoffset', (-t * 40).toFixed(1));
      AR2.style.opacity = smooth(t2n - 0.2, t2n, t).toFixed(3);
      L(Y2, 755, 200, smooth(t2n - 0.15, t2n, t), lerp(1.5, 1, Math.min(1, pop(t, t2n - 0.1))));
      const qk = Math.min(1, pop(t, tGz - 0.1, 2.0));
      L(QI, 450, 520, smooth(tGz - 0.15, tGz + 0.05, t) * 0.8 * (1 - smooth(tMm - 0.4, tMm - 0.15, t)), lerp(0.5, 1, qk));
      const pk = pop(t, tMm - 0.2, 2.2);
      L(PAY, 150, 370, smooth(tMm - 0.25, tMm - 0.05, t), lerp(0.4, 1, Math.min(1, pk)) * (1 + 0.08 * FX.pulse(t, t65 + 0.3, 0.05, 0.3)));
      L(MM, 150, 500, smooth(tMm - 0.05, tMm + 0.1, t), lerp(1.4, 1, Math.min(1, pop(t, tMm))));
      // 数字跳动
      const ck = E.outCubic(smooth(tMm + 0.2, t65 + 0.35, t));
      const done = t >= t65 + 0.35;
      const txt = `−¥${Math.round(6500 * ck)}${done ? '<em>多元</em>' : ''}`;
      if (N2.innerHTML !== txt) N2.innerHTML = txt;
      const jit = (1 - smooth(t65 + 0.3, t65 + 0.4, t)) * 4 * Math.sin(t * 47);
      L(N2, 590 + jit, 375, smooth(tMm + 0.1, tMm + 0.3, t), (1 + 0.12 * FX.pulse(t, t65 + 0.35, 0.05, 0.3)));
      // 对比条
      const bk = ck;
      const bo = smooth(tMm, tMm + 0.2, t);
      L(BT1, 90, 620, bo); L(BT2, 90, 715, bo * smooth(t5 - 0.2, t5, t));
      BR1.style.transform = `translate(160px,598px) scaleX(${bk.toFixed(3)})`; BR1.style.opacity = bo.toFixed(3);
      L(V1, 770, 620, smooth(t65 + 0.3, t65 + 0.5, t));
      BR2.style.transform = `translate(160px,693px)`; BR2.style.opacity = smooth(tPei - 0.2, tPei, t).toFixed(3);
      L(PEI, 290, 715, smooth(tPei - 0.1, tPei + 0.05, t), lerp(1.6, 1, Math.min(1, pop(t, tPei - 0.05, 2.8))) * (1 + 0.06 * Math.sin((t - tPei) * 6) * smooth(tPei + 0.4, tPei + 0.6, t)));
      L(ONLY, 520, 715, smooth(t5 - 0.1, t5 + 0.1, t));
      L(SR2, 680, 795, smooth(T, T + 0.3, t));
    }

    // ===== 卡 3
    if (sl > 1.05) {
      const T = tS3 + 0.3;
      H3.forEach((e, j) => L(e, [130, 690, 450][j], [60, 60, 112][j], smooth(T - 0.3, T, t)));
      L(H3[1], 690, 60, smooth(tSx - 0.15, tSx, t), lerp(1.4, 1, Math.min(1, pop(t, tSx - 0.1))));
      const bk = pop(t, Math.min(T, tYhk - 0.2), 2.2);
      L(BANK, 700, 230, smooth(T - 0.2, T, t), lerp(0.4, 1, Math.min(1, bk)), lerp(-10, -4, Math.min(1, bk)));
      const gk = Math.min(1, pop(t, tSx, 2.0));
      L(GUO, 450, 540, smooth(tSx - 0.05, tSx + 0.15, t) * (1 - smooth(tHl - 0.3, tHl - 0.05, t)), lerp(0.5, 1, gk));
      const hk = pop(t, tHl - 0.15, 2.4);
      L(HL, 160, 230, smooth(tHl - 0.2, tHl, t), lerp(0.4, 1, Math.min(1, hk)), 2 * Math.sin(t * 1.8));
      // 钱从银行卡流向哈啰
      AR3.setAttribute('d', 'M 530 230 Q 400 170 270 230'); AR3.setAttribute('stroke-dashoffset', (t * 60).toFixed(1));
      const fo = smooth(tHl + 0.05, tHl + 0.25, t) * (1 - smooth(t7 + 0.2, t7 + 0.6, t));
      AR3.style.opacity = fo.toFixed(3);
      COINS.forEach((c, j) => {
        const u = ((t - tHl) * 0.9 + j / 4) % 1;
        const x = (1 - u) * (1 - u) * 530 + 2 * u * (1 - u) * 400 + u * u * 270, y = (1 - u) * (1 - u) * 230 + 2 * u * (1 - u) * 170 + u * u * 230;
        L(c, x, y, fo * (t > tHl + 0.05 ? smooth(0, 0.1, u) * (1 - smooth(0.9, 1, u)) : 0));
      });
      const ck = E.outCubic(smooth(tHl + 0.1, t800 + 0.3, t));
      const done = t >= t800 + 0.3;
      const txt = `−¥${Math.round(800 * ck)}${done ? '<em>多元</em>' : ''}`;
      if (N3.innerHTML !== txt) N3.innerHTML = txt;
      const sh = E.inOutCubic(smooth(t7 - 0.3, t7 + 0.2, t));
      L(N3, 440, lerp(520, 395, sh), smooth(tHl, tHl + 0.2, t), lerp(1.4, 1, sh) * (1 + 0.12 * FX.pulse(t, t800 + 0.3, 0.05, 0.3)));
      // 妻子旧号 → 未成年人
      const wk = Math.min(1, pop(t, tQz - 0.2, 2.0));
      L(WIFE, 150, 600, smooth(tQz - 0.25, tQz - 0.05, t) * 0.75, lerp(0.5, 0.9, wk));
      const fly = E.inOutCubic(smooth(tJs - 0.35, tJs + 0.25, t));
      const px = lerp(370, 590, fly), py = lerp(560, 590, fly) - 140 * Math.sin(Math.PI * fly);
      L(P3, px, py, smooth(tQz - 0.1, tQz + 0.1, t), lerp(1, 0.9, fly), lerp(-4, -8, fly));
      L(ST3, lerp(430, 620, fly), py - 40, smooth(tTy - 0.1, tTy, t), lerp(2, 0.9, Math.min(1, pop(t, tTy - 0.05, 2.8, 0.5))), -12);
      ARC3.setAttribute('d', 'M 300 500 Q 450 380 600 540'); ARC3.setAttribute('stroke-dashoffset', (-t * 50).toFixed(1));
      ARC3.style.opacity = (smooth(tWcn - 0.2, tWcn, t) * (1 - smooth(tJs + 0.3, tJs + 0.6, t))).toFixed(3);
      const mk = Math.min(1, pop(t, tWcn - 0.15, 2.2));
      L(MINOR, 750, 600, smooth(tWcn - 0.2, tWcn, t), lerp(0.4, 0.9, mk) * (1 + 0.06 * FX.pulse(t, tJs + 0.25, 0.05, 0.3)));
      L(JS, 450, 710, smooth(tJs - 0.05, tJs + 0.1, t), lerp(1.5, 1, Math.min(1, pop(t, tJs, 2.6))));
      L(SR3, 450, 800, smooth(T, T + 0.3, t));
    }
  };
});
