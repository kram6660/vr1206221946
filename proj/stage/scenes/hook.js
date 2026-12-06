// hook（s0_01–s0_07，0 → s1_01 前 0.35s）：
// s0_01 黄色钥匙号码牌「138 **** 8899」居中弹入，左下青色「你」、右下灰紫半透明剪影「别人用过？」，牌子两边各连一条虚线；
// s0_02 橙色「营业厅」（标签「运营商」）升起，号码牌缩进柜台再弹出，沿弧线飞到青色「记者」手上；尾号 99 闪光 +「尾号 99 · 挺吉利」；
// s0_03 记者和号码牌退到左栏，右侧手机滑入：网盘登录页，黄虚线把号码「打」进手机号框；绿边短信「验证码 482913」落下，6 格逐个填好；
// s0_04 虚线框「注册」被红✕打掉（左栏「没出现注册」），屏幕闪一下直接切到「我的网盘 · 已登录」，左栏「直接登录 ✓」；
// s0_05 文件格（相册/个人资料/家庭合影/视频/备份/收藏）逐个弹出，「家庭合影」放大飞出成相框（三个剪影），「大量个人资料」；
// s0_06 手机下方弹出「账号与安全」卡「绑定手机 138 **** 8899」，黄虚线从记者手里的号码牌连过去，两边同时脉冲，「正是这个号」；
// s0_07 卡上第二行「绑定时间 3年前」+ 红色倒转时钟，红大字「3年前」砸下。全程（自 s0_02）右下出处「法治日报 · 2026-01-13」。
K.def('hook', { acc: K.C.sky, acc2: K.C.yellow, bg: '#04070c' }, (S, K) => {
  const { C, a, b, w, lerp, smooth, E, springIn, el, ap, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 4101, { floorY: 640 });
  el('style', null, document.head, `
.nh-plate{position:absolute;width:430px;height:96px;transform-style:flat}
.nh-plate .bd{position:absolute;left:0;top:0;width:345px;height:96px;border-radius:20px;border:5px solid ${C.yellow};background:rgba(20,18,2,.96);box-sizing:border-box;
 box-shadow:0 0 30px rgba(228,221,14,.6);font:900 42px/86px ${MONO};color:${C.yellow};text-align:center;white-space:nowrap;letter-spacing:1px}
.nh-plate .bd b{display:inline-block;color:#fff6a0;text-shadow:0 0 calc(4px + 18px*var(--g,0)) ${C.yellow}}
.nh-plate svg{position:absolute;left:335px;top:22px}
.nh-shop{position:absolute;width:340px;height:300px;transform-style:flat}
.nh-shop .rf{position:absolute;left:-10px;top:0;width:360px;height:70px;background:${C.orange};clip-path:polygon(8% 100%,50% 0,92% 100%);filter:drop-shadow(0 0 10px rgba(230,160,71,.7))}
.nh-shop .bx{position:absolute;left:20px;top:70px;width:300px;height:230px;border-radius:10px;border:6px solid ${C.orange};background:linear-gradient(180deg,#22160a,#0e0904);box-shadow:0 0 30px rgba(230,160,71,.45);box-sizing:border-box}
.nh-shop .tx{position:absolute;left:0;right:0;top:16px;text-align:center;font:900 52px/1.2 ${CJK};color:#ffb760;text-shadow:0 0 12px rgba(230,160,71,.7)}
.nh-shop .ct{position:absolute;left:30px;right:30px;bottom:24px;height:70px;border-radius:8px;border:5px solid ${C.orange};background:rgba(230,160,71,.14);box-sizing:border-box}
.nh-shop .wn{position:absolute;top:96px;width:70px;height:44px;border:4px solid rgba(230,160,71,.7);border-radius:6px;background:rgba(230,160,71,.15);box-sizing:border-box}
.nh-ph{position:absolute;width:460px;height:800px;border-radius:58px;border:6px solid ${C.cyan};background:#03050b;box-sizing:border-box;box-shadow:0 0 40px rgba(55,207,213,.45);transform-style:flat}
.nh-ph .nt{position:absolute;left:170px;top:20px;width:108px;height:22px;border-radius:11px;background:#111a28}
.nh-ph .sc{position:absolute;left:14px;top:56px;width:420px;height:690px;border-radius:30px;background:linear-gradient(180deg,#0e1830,#060a16);overflow:hidden}
.nh-ph .pg{position:absolute;left:0;top:0;width:420px;height:690px}
.nh-ph .fl{position:absolute;inset:0;background:#cfefff;opacity:0}
.nh-hd{position:absolute;left:0;right:0;top:34px;display:flex;align-items:center;justify-content:center;gap:16px;font:900 54px/1.2 ${CJK};color:#e8ebef}
.nh-fl{position:absolute;left:24px;font:800 34px/1.2 ${CJK};color:#9fb4c8}
.nh-in{position:absolute;left:24px;width:372px;height:84px;border-radius:16px;border:4px solid #33445e;background:#050912;box-sizing:border-box;font:900 40px/76px ${MONO};color:${C.yellow};padding-left:22px;white-space:nowrap;overflow:hidden}
.nh-in.on{border-color:${C.yellow};box-shadow:0 0 16px rgba(228,221,14,.4)}
.nh-cd{position:absolute;top:368px;width:54px;height:76px;border-radius:12px;border:4px solid #33445e;background:#050912;box-sizing:border-box;font:900 44px/68px ${MONO};color:${C.green};text-align:center}
.nh-cd.on{border-color:${C.green};box-shadow:0 0 14px rgba(62,240,138,.45)}
.nh-btn{position:absolute;left:24px;top:484px;width:372px;height:90px;border-radius:20px;background:${C.sky};color:#03101c;font:900 44px/90px ${CJK};text-align:center}
.nh-reg{position:absolute;left:84px;top:598px;width:252px;height:70px;border-radius:16px;border:4px dashed #6f7f92;box-sizing:border-box;font:800 36px/62px ${CJK};color:#8a97a8;text-align:center}
.nh-bar{position:absolute;left:24px;right:24px;top:26px;display:flex;align-items:center;justify-content:space-between;font:900 44px/1.2 ${CJK};color:#e8ebef}
.nh-bar i{font-style:normal;padding:2px 14px;border-radius:12px;border:3px solid ${C.green};color:${C.green};font:900 34px/1.25 ${CJK};background:rgba(62,240,138,.12)}
.nh-us{position:absolute;left:24px;top:104px;display:flex;align-items:center;gap:18px;font:800 38px/1.2 ${CJK};color:#cfd8e3}
.nh-av{width:72px;height:72px;border-radius:50%;border:4px solid ${C.purple};background:#120a1e;position:relative;overflow:hidden;box-sizing:border-box}
.nh-av:before{content:'';position:absolute;left:21px;top:10px;width:22px;height:22px;border-radius:50%;background:${C.purple};opacity:.8}
.nh-av:after{content:'';position:absolute;left:10px;top:36px;width:44px;height:40px;border-radius:22px 22px 0 0;background:${C.purple};opacity:.8}
.nh-tl{position:absolute;width:180px;height:130px;border-radius:20px;border:4px solid var(--c);background:rgba(8,14,28,.96);box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
 font:900 34px/1.15 ${CJK};color:#e8ebef;white-space:nowrap;box-shadow:0 0 14px color-mix(in srgb,var(--c) 35%,transparent)}
.nh-sms{position:absolute;width:420px;height:116px;border-radius:24px;border:5px solid ${C.green};background:rgba(3,14,8,.97);box-sizing:border-box;box-shadow:0 0 28px rgba(62,240,138,.5);transform-style:flat}
.nh-sms .ic{position:absolute;left:20px;top:26px;width:56px;height:56px}
.nh-sms .t1{position:absolute;left:92px;top:8px;font:800 34px/1.3 ${CJK};color:#9fe8bd}
.nh-sms .t2{position:absolute;left:92px;top:54px;font:900 42px/1.2 ${CJK};color:#e8ebef;white-space:nowrap}
.nh-sms .t2 b{font:900 44px/1.2 ${MONO};color:${C.green};letter-spacing:2px;text-shadow:0 0 10px rgba(62,240,138,.6)}
.nh-photo{position:absolute;width:320px;height:250px;border-radius:14px;border:8px solid #f1e7d6;background:#1a1220;box-sizing:border-box;box-shadow:0 0 30px rgba(255,184,222,.45);transform-style:flat;overflow:hidden}
.nh-photo svg{position:absolute;left:0;top:0}
.nh-card{position:absolute;width:560px;padding:18px 28px 20px;border-radius:26px;border:5px solid ${C.yellow};background:#0a0a03;box-sizing:border-box;box-shadow:0 0 34px rgba(228,221,14,.4);transform-style:flat}
.nh-card .tt{font:800 34px/1.2 ${CJK};color:#b9c4d0}
.nh-card .r{display:flex;align-items:center;gap:20px;margin-top:12px;white-space:nowrap;font:900 40px/1.25 ${CJK};color:#e8ebef}
.nh-card .r .n{font:900 42px/1.2 ${MONO};color:${C.yellow};text-shadow:0 0 10px rgba(228,221,14,.5)}
.nh-card .r2 .n{font:900 48px/1.2 ${CJK};color:${C.red};text-shadow:0 0 12px rgba(255,59,92,.6)}
.nh-card .r2 svg{flex:none}
.nh-spk{position:absolute;font:900 44px/1 ${CJK};color:${C.yellow};text-shadow:0 0 14px ${C.yellow};transform-style:flat}
`);
  const KEY = `<svg width="90" height="52" viewBox="0 0 90 52"><path d="M0 16 H86 V36 H72 V48 H60 V36 H48 V44 H36 V36 H0 Z" fill="${C.yellow}" style="filter:drop-shadow(0 0 8px ${C.yellow})"/></svg>`;
  const CLOUD = (sz) => `<svg width="${sz}" height="${sz * 0.69}" viewBox="0 0 64 44"><path d="M16 40 H48 A12 12 0 0 0 50 16 A17 17 0 0 0 19 12 A13 13 0 0 0 8 27 A7 7 0 0 0 16 40 Z" fill="rgba(79,195,247,.25)" stroke="${C.sky}" stroke-width="4.5"/></svg>`;
  const FOLD = (c) => `<svg width="58" height="44" viewBox="0 0 58 44"><path d="M3 8 Q3 4 7 4 H22 L28 10 H51 Q55 10 55 14 V38 Q55 41 51 41 H7 Q3 41 3 38 Z" fill="${c}" fill-opacity=".25" stroke="${c}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  const PIC = (c) => `<svg width="58" height="44" viewBox="0 0 58 44"><rect x="3" y="3" width="52" height="38" rx="6" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="4"/><circle cx="18" cy="15" r="5" fill="${c}"/><path d="M6 38 L22 22 L32 31 L40 24 L53 37" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/></svg>`;

  // ---------- 元素
  const SRC = K.src(S.hudw, '法治日报 · 2026-01-13');
  const LL = K.lines(S.world, 1400, 2000);
  const P_YOU = K.path(LL, 'M 0 0', C.cyan, 4, '10 12');
  const P_GH = K.path(LL, 'M 0 0', C.purple, 4, '10 12');
  const P_TYPE = K.path(LL, 'M 0 0', C.yellow, 5, '12 12');
  const P_BIND = K.path(LL, 'M 0 0', C.yellow, 6, '16 12');

  const YOU = K.person(S.world, C.cyan, '你', true);
  const GH = K.person(S.world, C.purple, '别人用过？');
  const SHOP = el('div', 'nh-shop', S.world, `<div class="rf"></div><div class="bx"><div class="tx">营业厅</div><div class="wn" style="left:30px"></div><div class="wn" style="right:30px"></div><div class="ct"></div></div>`);
  const SHOPL = K.lb(S.world, C.orange, '运营商');
  const REP = K.person(S.world, C.cyan, '记者', true);
  const PLATE = el('div', 'nh-plate', S.world, `<div class="bd">138 **** 88<b>99</b></div>${KEY}`);
  const P99 = PLATE.querySelector('b');
  const LUCK = K.lb(S.world, C.pink, '尾号 99 · 挺吉利');
  const SPK = [0, 1, 2, 3].map(() => el('div', 'nh-spk', S.world, '✦'));

  const PH = el('div', 'nh-ph', S.world, `<div class="nt"></div><div class="sc">
    <div class="pg lg">
      <div class="nh-hd">${CLOUD(82)}<span>网盘</span></div>
      <div class="nh-fl" style="top:150px">手机号</div><div class="nh-in" style="top:196px"></div>
      <div class="nh-fl" style="top:318px">验证码</div>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<div class="nh-cd" style="left:${24 + i * 63.6}px"></div>`).join('')}
      <div class="nh-btn">登录</div>
      <div class="nh-reg">注册？</div>
    </div>
    <div class="pg ac">
      <div class="nh-bar"><span>我的网盘</span><i>已登录</i></div>
      <div class="nh-us"><div class="nh-av"></div><span>欢迎回来</span></div>
    </div>
    <div class="fl"></div></div>`);
  const LG = PH.querySelector('.lg'), AC = PH.querySelector('.ac'), FLS = PH.querySelector('.fl');
  const INP = PH.querySelector('.nh-in'), CDS = [...PH.querySelectorAll('.nh-cd')], REG = PH.querySelector('.nh-reg');
  const TILES = [['相册', C.pink, PIC], ['个人资料', C.sky, FOLD], ['家庭合影', C.orange, PIC], ['视频', C.purple, PIC], ['备份', C.green, FOLD], ['收藏', C.yellow, FOLD]].map(([n, c, ic], i) => {
    const e = el('div', 'nh-tl', AC, `${ic(c)}<span>${n}</span>`); e.style.setProperty('--c', c);
    e.style.left = (24 + (i % 2) * 192) + 'px'; e.style.top = (200 + Math.floor(i / 2) * 150) + 'px'; return e;
  });
  const SMS = el('div', 'nh-sms', S.world, `<svg class="ic" viewBox="0 0 56 56"><path d="M8 6 H48 A6 6 0 0 1 54 12 V36 A6 6 0 0 1 48 42 H22 L10 52 V42 H8 A6 6 0 0 1 2 36 V12 A6 6 0 0 1 8 6 Z" fill="rgba(62,240,138,.22)" stroke="${C.green}" stroke-width="4.5"/></svg>
    <div class="t1">短信 · 网盘</div><div class="t2">验证码 <b>482913</b></div>`);
  const CODE = '482913';
  const XM = K.xmark(S.world);
  const NOREG = K.lb(S.world, C.red, '没出现「注册」');
  const IN_OK = K.lb(S.world, C.green, '直接登录 ✓');
  const LOTS = K.lb(S.world, C.sky, '大量个人资料');
  const PHOTO = el('div', 'nh-photo', S.world, `<svg width="304" height="234" viewBox="0 0 304 234">
    <defs><linearGradient id="nh_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a5e"/><stop offset="1" stop-color="#c0705a"/></linearGradient></defs>
    <rect width="304" height="234" fill="url(#nh_sky)"/><circle cx="240" cy="62" r="26" fill="#ffd38a" opacity=".8"/>
    <rect y="186" width="304" height="48" fill="#2a3a2a"/>
    <g fill="#140c18" opacity=".92"><circle cx="92" cy="92" r="24"/><path d="M52 190 Q52 122 92 122 Q132 122 132 190 Z"/>
    <circle cx="200" cy="98" r="22"/><path d="M164 190 Q164 128 200 128 Q236 128 236 190 Z"/>
    <circle cx="148" cy="136" r="16"/><path d="M122 192 Q122 156 148 156 Q174 156 174 192 Z"/></g></svg>`);
  const PHOTOL = K.lb(S.world, C.pink, '家庭合影');
  const CARD = el('div', 'nh-card', S.world, `<div class="tt">账号与安全</div>
    <div class="r r1"><span>绑定手机</span><span class="n">138 **** 8899</span></div>
    <div class="r r2"><span>绑定时间</span><svg class="clk" width="54" height="54" viewBox="-27 -27 54 54"><circle r="22" fill="none" stroke="${C.red}" stroke-width="5"/><path class="hd" d="M0 0 V-15" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/><path d="M0 0 H10" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/><path d="M-24 -8 L-27 -20 L-15 -15" fill="${C.red}"/></svg><span class="n">3年前</span></div>`);
  const R2 = CARD.querySelector('.r2'), CLK = CARD.querySelector('.clk .hd'), CNUM = CARD.querySelector('.r1 .n');
  const SAME = K.lb(S.world, C.yellow, '正是这个号');
  const BIG3 = K.bigc(S.world, C.red, '3年前'); BIG3.style.fontSize = '96px';

  // ---------- 时间
  const t1 = a('s0_01'), tBie = w('s0_01', '别人'), b1 = b('s0_01');
  const t2 = a('s0_02'), tYyt = w('s0_02', '营业厅'), tXin = w('s0_02', '新号'), tWei = w('s0_02', '尾号'), tJi = w('s0_02', '吉利');
  const t3 = a('s0_03'), tWp = w('s0_03', '网盘'), tSj = w('s0_03', '手机号'), tYzm = w('s0_03', '验证码'), b3 = b('s0_03');
  const t4 = a('s0_04'), tReg = w('s0_04', '注册'), tJump = w('s0_04', '直接跳进'), tDl = w('s0_04', '已经登录');
  const t5 = a('s0_05'), tDl5 = w('s0_05', '大量'), tFam = w('s0_05', '家庭合影');
  const t6 = a('s0_06'), tZs = w('s0_06', '正是'), tGh = w('s0_06', '这个号');
  const t7 = a('s0_07'), t3y = w('s0_07', '3年前'), b7 = b('s0_07');
  const tEnd = K.a('s1_01') - 0.35;
  const tB = t3 - 0.45;                       // 进入手机阶段
  const tIn = t2 - 0.15, tOut = tXin - 0.1;   // 号码牌缩进柜台 / 弹出
  const tLand = tOut + 0.65;
  const tType = Math.max(tSj - 0.05, tWp + 0.3), tFill = tYzm + 0.35, tFillE = Math.min(b3 - 0.1, tFill + 0.9);
  const tSms = tYzm - 0.2;
  const tX = tReg + 0.05, tFlash = tJump + 0.05;
  const tCard = t6 - 0.1, tR2 = t7 - 0.05, tBig = t3y - 0.05;
  K.HITS.push([tLand, 0.2], [tX + 0.05, 0.22], [tFlash, 0.3], [tFam + 0.25, 0.2], [tGh, 0.22], [tBig + 0.06, 0.35]);

  // 布局
  const PX = 160, PY = -110;                 // 手机中心
  const PLA = [0, -250], SHOPP = [-250, -250], REPA = [250, 40], REPB = [-300, 175], PLB = [-270, -40];
  const rnd = (i) => { const s = Math.sin(i * 91.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
  const f2 = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const mn = (x) => Math.min(1, x);

  S.update = (t) => {
    K.cam(S, FX.poseTrack([[0, { dist: -60, yaw: -4, pitch: 4 }], [b1, { dist: 30, yaw: 2, pitch: 4 }, 'inOutSine'], [tLand, { dist: -20, yaw: -3, pitch: 5 }, 'inOutSine'],
      [tB + 0.6, { dist: -40, yaw: 3, pitch: 4 }, 'inOutSine'], [tFill, { dist: 20, yaw: -2, pitch: 4 }, 'inOutSine'], [tJump + 0.4, { dist: 60, yaw: 2, pitch: 5 }, 'inOutCubic'],
      [tFam + 0.4, { dist: 10, yaw: -3, pitch: 4 }, 'inOutSine'], [tGh + 0.3, { dist: 30, yaw: 2, pitch: 4 }, 'inOutSine'], [tBig + 0.3, { dist: 70, yaw: -1, pitch: 5 }, 'inOutCubic'], [tEnd + 0.4, { dist: 50, yaw: 2, pitch: 4 }, 'inOutSine']], t), t, 4101, 0.9);
    S.bd.update(t, 0);
    FX.place(LL.e, { x: 0, y: 0, z: 5 });
    const mB = E.inOutCubic(smooth(tB, tB + 0.65, t));          // A → B 布局
    K.pc(SRC, { x: 290, y: 352, z: 30, o: smooth(t2 - 0.2, t2 + 0.1, t) });

    // ---- s0_01 你 / 别人
    const yk = springIn(t, 0.1, { freq: 1.9 });
    const yo = smooth(0, 0.3, t) * (1 - smooth(t2 - 0.2, t2 + 0.2, t));
    const YP = [-260, 60], GP = [260, 60];
    K.pc(YOU, { x: YP[0], y: YP[1] + 4 * Math.sin(t * 2.3), z: lerp(-200, 0, mn(yk)), s: 1.05, o: yo });
    const gk = springIn(t, tBie - 0.2, { freq: 1.8 });
    const go = smooth(tBie - 0.25, tBie + 0.1, t) * (1 - smooth(t2 - 0.2, t2 + 0.2, t));
    K.pc(GH, { x: GP[0], y: GP[1] + 6 * Math.sin(t * 1.7 + 1), z: lerp(-250, 0, mn(gk)), s: 1.05, o: go * (0.5 + 0.08 * Math.sin(t * 6)) });

    // ---- 营业厅 + 记者
    const sk = springIn(t, t2 - 0.25, { freq: 1.8 });
    const so = smooth(t2 - 0.3, t2, t) * (1 - smooth(tB, tB + 0.35, t));
    K.pc(SHOP, { x: SHOPP[0], y: SHOPP[1] + lerp(160, 0, mn(sk)), z: 0, s: lerp(0.6, 1, mn(sk)), o: so });
    K.pc(SHOPL, { x: SHOPP[0], y: SHOPP[1] + 200, z: 40, s: 1, o: so * smooth(tYyt - 0.2, tYyt, t) });
    const rk = springIn(t, t2 + 0.1, { freq: 1.9 });
    const rx = lerp(REPA[0], REPB[0], mB), ry = lerp(REPA[1], REPB[1], mB);
    K.pc(REP, { x: rx, y: ry + 4 * Math.sin(t * 2.1), z: lerp(-200, 0, mn(rk)), s: lerp(1.05, 0.85, mB), o: smooth(t2 + 0.05, t2 + 0.35, t) });

    // ---- 号码牌
    const pk = springIn(t, 0.05, { freq: 1.9, damp: 0.5 });
    let px = PLA[0], py = PLA[1], ps = 1.25 * lerp(0.4, 1, mn(pk)), pr = -3 + 2 * Math.sin(t * 1.5);
    const dip = E.inOutCubic(smooth(tIn, tIn + 0.4, t));
    px = lerp(px, SHOPP[0], dip); py = lerp(py, SHOPP[1] + 85, dip); ps = lerp(ps, 0.5, dip);
    const fly = E.inOutCubic(smooth(tOut, tLand, t));
    const hA = [REPA[0] - 10, REPA[1] - 175];
    px = lerp(px, hA[0], fly); py = lerp(py, hA[1], fly) - 220 * Math.sin(Math.PI * fly); ps = lerp(ps, 0.9, fly); pr = lerp(pr, 0, fly) + 18 * Math.sin(Math.PI * fly);
    px = lerp(px, PLB[0], mB); py = lerp(py, PLB[1], mB); ps = lerp(ps, 0.82, mB);
    const pPulse = FX.pulse(t, tLand, 0.04, 0.3) + FX.pulse(t, tGh, 0.04, 0.35) + 0.6 * FX.pulse(t, tType, 0.04, 0.3);
    K.pc(PLATE, { x: px + 40 * ps * 0, y: py + 5 * Math.sin(t * 2.6), z: 60 + 80 * Math.sin(Math.PI * fly), s: ps * (1 + 0.08 * pPulse), rz: pr, o: smooth(0.02, 0.2, t) });
    const glow = clamp(smooth(tWei - 0.1, tWei + 0.2, t) * (0.7 + 0.3 * Math.sin(t * 9)) * (1 - smooth(tB, tB + 0.3, t)) + 0.8 * FX.pulse(t, tGh, 0.05, 0.4), 0, 1);
    P99.style.setProperty('--g', glow.toFixed(3));
    // 你 / 别人 的虚线
    const pl = [px - 120 * ps, py + 40 * ps], pr2 = [px + 120 * ps, py + 40 * ps];
    P_YOU.p.setAttribute('d', `M ${f2(...pl)} Q ${f2(YP[0], py + 40)} ${f2(YP[0], YP[1] - 110)}`);
    P_YOU.p.setAttribute('stroke-dashoffset', (-t * 40).toFixed(1)); P_YOU.p.style.opacity = (0.85 * yo * smooth(0.4, 0.8, t) * (1 - dip)).toFixed(3);
    P_GH.p.setAttribute('d', `M ${f2(...pr2)} Q ${f2(GP[0], py + 40)} ${f2(GP[0], GP[1] - 110)}`);
    P_GH.p.setAttribute('stroke-dashoffset', (t * 40).toFixed(1)); P_GH.p.style.opacity = (0.75 * go * (1 - dip)).toFixed(3);
    // 吉利
    const lk = springIn(t, tWei - 0.1, { freq: 2.4 });
    const lo = ap(t, tWei - 0.1, tB + 0.2, 0.15);
    K.pc(LUCK, { x: hA[0] + 20, y: hA[1] - 120, z: lerp(-150, 90, mn(lk)), s: lerp(1.5, 1, mn(lk)) * (1 + 0.06 * FX.pulse(t, tJi, 0.04, 0.3)), rz: -3, o: lo });
    SPK.forEach((e, i) => {
      const ang = i * 1.57 + t * 1.2, r = 70 + 14 * Math.sin(t * 5 + i);
      const cx = px + 100 * ps, cy = py;
      K.pc(e, { x: cx + r * Math.cos(ang) * 1.6, y: cy + r * Math.sin(ang) * 0.8, z: 80, s: 0.6 + 0.5 * Math.abs(Math.sin(t * 4 + i * 1.3)), o: smooth(tWei, tWei + 0.15, t) * (1 - smooth(tB, tB + 0.3, t)) });
    });

    // ---- 手机
    const hk = springIn(t, tB + 0.05, { freq: 1.7, damp: 0.6 });
    K.pc(PH, { x: lerp(760, PX, mn(hk)), y: PY + 4 * Math.sin(t * 1.6), z: 0, s: 1, rz: lerp(10, 0, mn(hk)) + 0.6 * Math.sin(t * 1.1), o: smooth(tB, tB + 0.2, t) });
    // 页面切换：登录 → 已登录账号
    const sw = E.inOutCubic(smooth(tFlash, tFlash + 0.35, t));
    LG.style.transform = `translateX(${(-420 * sw).toFixed(1)}px)`; AC.style.transform = `translateX(${(420 * (1 - sw)).toFixed(1)}px)`;
    FLS.style.opacity = (0.55 * FX.pulse(t, tFlash, 0.03, 0.14)).toFixed(3);
    // 输入手机号
    const num = '138 **** 8899', nn = clamp(Math.floor((t - tType) * 16), 0, num.length);
    const ns = num.slice(0, nn) + (nn < num.length && t > tType - 0.4 && Math.floor(t * 3) % 2 ? '|' : '');
    if (INP.textContent !== ns) INP.textContent = ns;
    INP.className = 'nh-in' + (t > tType - 0.1 && t < tFill ? ' on' : '');
    const ptO = smooth(tType - 0.2, tType, t) * (1 - smooth(tType + 0.9, tType + 1.2, t));
    const fx0 = PX - 230 + 14 + 24, fy0 = PY - 400 + 56 + 238;
    P_TYPE.p.setAttribute('d', `M ${f2(px + 140 * ps, py - 20)} Q ${f2(-140, fy0 - 80)} ${f2(fx0 + 30, fy0)}`);
    P_TYPE.p.setAttribute('stroke-dashoffset', (-t * 70).toFixed(1)); P_TYPE.p.style.opacity = (0.9 * ptO).toFixed(3);
    // 短信
    const mk = springIn(t, tSms, { freq: 2.2 });
    K.pc(SMS, { x: PX + 20, y: lerp(-760, -470, mn(mk)), z: 90, s: 1 + 0.04 * FX.pulse(t, tSms + 0.3, 0.04, 0.3), rz: lerp(-6, 0, mn(mk)), o: smooth(tSms - 0.05, tSms + 0.1, t) * (1 - smooth(tFillE + 0.1, tFillE + 0.4, t)) });
    CDS.forEach((c, i) => {
      const ti = lerp(tFill, tFillE, i / 5), on = t >= ti;
      const v = on ? CODE[i] : '';
      if (c.textContent !== v) c.textContent = v;
      c.className = 'nh-cd' + (on ? ' on' : '');
      c.style.transform = `scale(${(1 + 0.25 * FX.pulse(t, ti, 0.03, 0.15)).toFixed(3)})`;
    });
    // 注册 ✕
    REG.style.opacity = (1 - 0.6 * smooth(tX, tX + 0.2, t)).toFixed(3);
    const xk = springIn(t, tX, { freq: 2.6, damp: 0.5 });
    const regW = [PX - 230 + 14 + 210, PY - 400 + 56 + 633];
    K.pc(XM, { x: regW[0], y: regW[1], z: 70, s: lerp(2, 0.7, mn(xk)), rz: lerp(-30, 0, mn(xk)), o: smooth(tX - 0.05, tX + 0.05, t) * (1 - smooth(tFlash, tFlash + 0.15, t)) });
    const nk = springIn(t, tX + 0.05, { freq: 2.4 });
    K.pc(NOREG, { x: -280, y: -360, z: lerp(-150, 40, mn(nk)), s: lerp(1.4, 1, mn(nk)), rz: -2, o: ap(t, tX, t5 - 0.05, 0.2) });
    const ok = springIn(t, tDl - 0.15, { freq: 2.4 });
    K.pc(IN_OK, { x: -280, y: -250, z: lerp(-150, 40, mn(ok)), s: lerp(1.4, 1, mn(ok)) * (1 + 0.06 * FX.pulse(t, tDl, 0.04, 0.3)), o: ap(t, tDl - 0.15, t5 - 0.05, 0.2) });
    // 文件格
    TILES.forEach((e, i) => {
      const ti = i < 2 ? tDl + 0.1 + i * 0.2 : lerp(t5 - 0.1, tFam - 0.15, (i - 2) / 3);
      const k = clamp(springIn(t, ti, { freq: 2.6 }), 0, 1.2);
      e.style.opacity = smooth(ti - 0.02, ti + 0.08, t).toFixed(3);
      e.style.transform = `scale(${(0.4 + 0.6 * k).toFixed(3)})`;
      if (i === 2) e.style.boxShadow = `0 0 ${(14 + 26 * FX.pulse(t, tFam, 0.05, 0.4)).toFixed(0)}px ${C.orange}`;
    });
    const dk = springIn(t, tDl5 - 0.15, { freq: 2.4 });
    K.pc(LOTS, { x: -260, y: -505, z: lerp(-150, 40, mn(dk)), s: lerp(1.4, 1, mn(dk)), o: ap(t, tDl5 - 0.15, tCard + 0.1, 0.2) });
    // 家庭合影飞出
    const tile2 = [PX - 230 + 14 + 24 + 90, PY - 400 + 56 + 350 + 65];
    const fk = springIn(t, tFam - 0.05, { freq: 1.9, damp: 0.6 });
    const fm = mn(fk);
    const phx = lerp(tile2[0], -270, fm), phy = lerp(tile2[1], -320, fm);
    K.pc(PHOTO, { x: phx, y: phy, z: lerp(20, 50, fm), s: lerp(0.5, 1, fm) * (1 + 0.04 * FX.pulse(t, tFam + 0.25, 0.04, 0.3)), rz: lerp(0, -6, fm) + 1.2 * Math.sin(t * 1.3), o: smooth(tFam - 0.1, tFam, t) * (1 - 0.5 * smooth(tCard, tCard + 0.4, t) - 0.3 * smooth(tBig - 0.1, tBig + 0.2, t)) });
    K.pc(PHOTOL, { x: phx + 20, y: phy + 165, z: 60, s: 1, rz: -4, o: smooth(tFam + 0.2, tFam + 0.4, t) * (1 - smooth(tCard - 0.1, tCard + 0.2, t)) });

    // ---- 绑定卡
    const ck = springIn(t, tCard, { freq: 2.0, damp: 0.6 });
    const CP = [PX - 45, 95];
    K.pc(CARD, { x: CP[0], y: lerp(CP[1] + 200, CP[1], mn(ck)), z: lerp(-150, 50, mn(ck)), s: lerp(0.6, 1, mn(ck)) * (1 + 0.035 * FX.pulse(t, tBig, 0.04, 0.4)), rz: lerp(4, 0, mn(ck)), o: smooth(tCard - 0.05, tCard + 0.15, t) });
    R2.style.opacity = smooth(tR2 - 0.1, tR2 + 0.1, t).toFixed(3);
    CLK.setAttribute('transform', `rotate(${(-540 * E.outCubic(smooth(tR2, tBig + 0.4, t)) - 40 * t).toFixed(1)})`);
    CARD.style.boxShadow = `0 0 ${(34 + 36 * FX.pulse(t, tGh, 0.05, 0.45)).toFixed(0)}px rgba(228,221,14,${(0.4 + 0.35 * FX.pulse(t, tGh, 0.05, 0.45)).toFixed(2)})`;
    CNUM.style.textShadow = `0 0 ${(10 + 22 * FX.pulse(t, tGh, 0.05, 0.45)).toFixed(0)}px rgba(228,221,14,.8)`;
    const [cw, ch] = K.ctr(CARD);
    const nx = CP[0] - cw + CNUM.offsetLeft + 20, ny = CP[1] - ch + CNUM.offsetTop + 4;
    const bd = E.outCubic(smooth(tZs - 0.25, tZs + 0.35, t));
    const s0 = [PLB[0] + 30, PLB[1] + 32], e0 = [nx, ny];
    const cx1 = lerp(s0[0], -150, 1), cy1 = 40;
    const ex = lerp(s0[0], e0[0], bd), ey = lerp(s0[1], e0[1], bd);
    P_BIND.p.setAttribute('d', `M ${f2(...s0)} Q ${f2(lerp(s0[0], cx1, bd), lerp(s0[1], cy1, bd))} ${f2(ex, ey)}`);
    P_BIND.p.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1)); P_BIND.p.style.opacity = (smooth(tZs - 0.3, tZs - 0.1, t)).toFixed(3);
    const zk = springIn(t, tZs - 0.05, { freq: 2.4 });
    K.pc(SAME, { x: -270, y: -140, z: lerp(-150, 90, mn(zk)), s: lerp(1.5, 1, mn(zk)) * (1 + 0.06 * FX.pulse(t, tGh, 0.04, 0.3)), rz: -3, o: smooth(tZs - 0.1, tZs + 0.05, t) * (1 - smooth(tBig - 0.1, tBig + 0.1, t)) });

    // ---- 3年前
    const gk3 = springIn(t, tBig, { freq: 2.5, damp: 0.5 });
    K.pc(BIG3, { x: -265, y: -300, z: lerp(-300, 160, mn(gk3)), s: lerp(1.8, 1, mn(gk3)) * (1 + 0.015 * Math.sin((t - tBig) * 3)), rz: lerp(-12, -4, mn(gk3)), o: smooth(tBig - 0.08, tBig + 0.05, t) });
  };
});
