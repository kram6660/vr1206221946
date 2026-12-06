// howto (s5_01–s5_06)：自查清单。顶部三标签「我是新号主 / 我要换号 / 办新号」逐个点亮。
// s5_01 青色新号主 + 手机「运营商App」页，行「二次号码焕新」高亮，按钮「一键解绑」被按下 → 绿色扫描波发向右侧一列 App 方块，锁逐个变「解绑 ✓」。
// s5_02 中央绿框「一证通查」卡（绿放大镜 + 「工信部」签），上方黄色号码牌钥匙 + 橙签「注销之前 先查」。
// s5_03 卡里两栏依次打字：手机号 138 **** 8899、身份证后6位 ******（身份证小卡），放大镜扫过 → 结果行「关联账号 4 个」+ 四个 App 小块（示意）。
// s5_04 三张卡 ①支付 ②社交 ③网盘 依次弹入，箭头相连；「先解绑」锁依次弹开变绿✓，「再注销」下方号码牌盖红章「已注销」。
// s5_05 支付设置卡：红色「免密支付」拨钮开着、¥ 往外飞，手指按下拨钮 红→灰，¥ 停；绿签「✓ 手动关掉」。
// s5_06 右侧橙色营业厅「运营商」+ 橙色营业员，左侧青色新号主问气泡「这是不是二次号？」，柜台上号码牌带黄「？」。
// 出处角标「央视新闻 · 2026-01-23」全程。
K.def('howto', { acc: K.C.green, acc2: K.C.orange, bg: '#04070e' }, (S, K) => {
  const { C, a, b, w, lerp, smooth, E, springIn, el, ap, clamp } = K;
  const MONO = '"JetBrainsMono Nerd Font Mono","DejaVu Sans Mono",monospace';
  const CJK = '"Noto Sans CJK SC",sans-serif';
  S.bd = K.backdrop(S.world, 5506, { floorY: 640 });
  el('style', null, document.head, `
.hn-tabs{position:absolute;display:flex;gap:16px;transform-style:flat}
.hn-tabs b{display:block;width:300px;padding:10px 0;border-radius:20px;border:4px solid #3a4558;text-align:center;font:900 42px/1.2 ${CJK};color:#7d8a9c;background:rgba(4,6,10,.92);white-space:nowrap}
.hn-tabs b.on{border-color:var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 16%,#05070c);box-shadow:0 0 22px color-mix(in srgb,var(--c) 70%,transparent);transform:scale(1.07)}
.hn-tabs b.ok{border-color:#3ef08a;color:#3ef08a}
.hn-plate{position:absolute;height:var(--h);display:flex;align-items:center;transform-style:flat}
.hn-plate .bd{height:100%;display:flex;align-items:center;padding:0 calc(var(--h)*.28);border-radius:calc(var(--h)*.22);border:calc(var(--h)*.06) solid #e4dd0e;background:linear-gradient(180deg,#1d1b04,#0b0a02);box-shadow:0 0 calc(var(--h)*.3) rgba(228,221,14,.55),inset 0 0 calc(var(--h)*.15) rgba(228,221,14,.25);font:900 calc(var(--h)*.46)/1 ${MONO};color:#e4dd0e;white-space:nowrap;letter-spacing:1px;box-sizing:border-box}
.hn-plate svg{flex:none;margin-left:-4px}
.hn-ph{position:absolute;width:420px;height:700px;border-radius:56px;border:6px solid #37cfd5;background:#04060c;box-shadow:0 0 40px rgba(55,207,213,.45);transform-style:flat}
.hn-ph .nt{position:absolute;left:150px;top:16px;width:120px;height:26px;border-radius:13px;background:#0e1626}
.hn-ph .sc{position:absolute;left:16px;top:56px;width:388px;height:610px;border-radius:22px;background:linear-gradient(180deg,#0d1528,#070b16);overflow:hidden}
.hn-ph .hd{height:96px;background:#e6a047;color:#1a0e02;font:900 42px/96px ${CJK};text-align:center;white-space:nowrap}
.hn-ph .pl{position:absolute;left:24px;top:124px}
.hn-ph .rw{position:absolute;left:20px;right:20px;top:250px;height:190px;border-radius:20px;border:4px solid #26324a;background:rgba(62,240,138,.05);box-sizing:border-box;padding:20px 0 0;text-align:center}
.hn-ph .rw .n{font:900 42px/1.2 ${CJK};color:#e8ebef;white-space:nowrap}
.hn-ph .rw .bt{display:inline-block;margin-top:20px;padding:10px 34px;border-radius:40px;background:#3ef08a;color:#03140a;font:900 40px/1.2 ${CJK};white-space:nowrap;box-shadow:0 0 18px rgba(62,240,138,.7)}
.hn-ph .gh{position:absolute;left:24px;right:24px;height:36px;border-radius:10px;background:rgba(232,235,239,.08)}
.hn-app{position:absolute;width:400px;height:130px;border-radius:24px;border:4px solid var(--c);background:linear-gradient(180deg,#0f1626,#070a12);box-shadow:0 0 22px color-mix(in srgb,var(--c) 40%,transparent);transform-style:flat;box-sizing:border-box}
.hn-app .ic{position:absolute;left:18px;top:19px;width:84px;height:84px;border-radius:22px;background:var(--c);color:#04060c;font:900 52px/84px ${CJK};text-align:center;box-shadow:0 0 14px var(--c)}
.hn-app .ic svg{position:absolute;left:12px;top:12px}
.hn-app .nm{position:absolute;left:122px;top:14px;font:900 42px/1.2 ${CJK};color:#e8ebef;white-space:nowrap}
.hn-app .lk{position:absolute;left:122px;top:70px;display:flex;align-items:center;gap:8px;font:800 34px/1.2 ${CJK};color:#e6a047;white-space:nowrap}
.hn-app .ok{position:absolute;left:122px;top:68px;font:900 38px/1.2 ${CJK};color:#3ef08a;white-space:nowrap;text-shadow:0 0 12px rgba(62,240,138,.7)}
.hn-q{position:absolute;width:880px;box-sizing:border-box;padding:26px 36px 32px;border-radius:32px;border:6px solid #3ef08a;background:linear-gradient(180deg,#07170e,#050a08);box-shadow:0 0 44px rgba(62,240,138,.4);transform-style:flat}
.hn-q .h{display:flex;align-items:center;gap:20px;font:900 60px/1.2 ${CJK};color:#3ef08a;white-space:nowrap}
.hn-q .h .gv{margin-left:auto;padding:6px 20px;border-radius:14px;border:3px solid #e8ebef;font:900 36px/1.2 ${CJK};color:#e8ebef}
.hn-q .f{margin-top:24px;height:104px;border-radius:20px;border:4px solid #26324a;background:rgba(255,255,255,.03);display:flex;align-items:center;padding:0 26px;gap:22px;box-sizing:border-box;white-space:nowrap}
.hn-q .f .k{font:900 40px/1 ${CJK};color:#9fb0c4;width:250px}
.hn-q .f .v{font:900 48px/1 ${MONO};color:#e4dd0e;letter-spacing:2px}
.hn-q .f.on{border-color:#3ef08a}
.hn-q .res{margin-top:26px;height:130px;border-radius:22px;background:rgba(62,240,138,.1);border:4px dashed #3ef08a;display:flex;align-items:center;padding:0 26px;gap:16px;box-sizing:border-box;white-space:nowrap}
.hn-q .res .t{font:900 46px/1 ${CJK};color:#e8ebef}
.hn-q .res .t b{font:900 72px/1 ${MONO};color:#3ef08a;margin:0 8px;text-shadow:0 0 16px rgba(62,240,138,.8)}
.hn-q .res i{display:block;width:62px;height:62px;border-radius:16px;font:900 38px/62px ${CJK};color:#04060c;text-align:center;font-style:normal}
.hn-q .res .sy{margin-left:auto;padding:4px 12px;border-radius:10px;border:3px solid #e4dd0e;font:900 34px/1.2 ${CJK};color:#e4dd0e}
.hn-id{position:absolute;width:300px;height:190px;border-radius:20px;border:5px solid #4fc3f7;background:linear-gradient(135deg,#0d2033,#07101c);box-shadow:0 0 26px rgba(79,195,247,.45);transform-style:flat}
.hn-id .av{position:absolute;right:24px;top:30px;width:80px;height:100px;border-radius:12px;background:rgba(79,195,247,.2);border:3px solid #4fc3f7}
.hn-id .ln{position:absolute;left:24px;height:16px;border-radius:8px;background:rgba(232,235,239,.22)}
.hn-id .nm{position:absolute;left:22px;bottom:16px;font:900 34px/1 ${MONO};color:#e8ebef;white-space:nowrap}
.hn-mg{position:absolute;width:220px;height:220px;transform-style:flat}
.hn-mg svg{position:absolute;left:0;top:0;overflow:visible}
.hn-cd{position:absolute;width:260px;height:320px;border-radius:28px;border:5px solid var(--c);background:linear-gradient(180deg,#0f1626,#070a12);box-shadow:0 0 26px color-mix(in srgb,var(--c) 45%,transparent);transform-style:flat;box-sizing:border-box}
.hn-cd .no{position:absolute;left:-20px;top:-24px;width:66px;height:66px;border-radius:50%;background:#e8ebef;color:#04060c;font:900 42px/66px ${CJK};text-align:center}
.hn-cd .ic{position:absolute;left:80px;top:28px;width:100px;height:100px;border-radius:26px;background:var(--c);color:#04060c;font:900 62px/100px ${CJK};text-align:center;box-shadow:0 0 16px var(--c)}
.hn-cd .ic svg{position:absolute;left:15px;top:15px}
.hn-cd .nm{position:absolute;left:0;right:0;top:140px;text-align:center;font:900 48px/1.2 ${CJK};color:#e8ebef}
.hn-cd .lks{position:absolute;left:95px;top:208px;width:70px;height:90px}
.hn-cd .lks svg{position:absolute;left:0;top:0;overflow:visible}
.hn-ar{position:absolute;font:900 64px/1 ${CJK};color:#e8ebef;opacity:.75;transform-style:flat}
.hn-stp{position:absolute;padding:6px 26px;border-radius:14px;border:7px solid #ff3b5c;color:#ff3b5c;font:900 64px/1.1 ${CJK};background:rgba(30,4,10,.85);white-space:nowrap;box-shadow:0 0 24px rgba(255,59,92,.6);transform-style:flat}
.hn-pay{position:absolute;width:800px;box-sizing:border-box;padding:26px 34px 34px;border-radius:32px;border:6px solid #ff3b5c;background:linear-gradient(180deg,#1a0710,#080306);box-shadow:0 0 44px rgba(255,59,92,.45);transform-style:flat}
.hn-pay .h{display:flex;align-items:center;gap:18px;font:900 46px/1.2 ${CJK};color:#ff8aa0;white-space:nowrap}
.hn-pay .h i{display:block;width:70px;height:70px;border-radius:18px;background:#ff3b5c;color:#04060c;font:900 46px/70px ${CJK};text-align:center;font-style:normal}
.hn-pay .rw{margin-top:28px;height:140px;padding:0 30px;border-radius:24px;border:4px solid #ff3b5c;background:rgba(255,59,92,.08);display:flex;align-items:center;justify-content:space-between;box-sizing:border-box}
.hn-pay .rw .n{font:900 56px/1 ${CJK};color:#fff;white-space:nowrap}
.hn-tg{position:relative;flex:none;width:170px;height:88px;border-radius:44px;background:#ff3b5c}
.hn-tg i{position:absolute;top:8px;left:90px;width:72px;height:72px;border-radius:50%;background:#e8ebef;box-shadow:0 4px 10px rgba(0,0,0,.5)}
.hn-yen{position:absolute;font:900 64px/1 ${MONO};color:#ff3b5c;text-shadow:0 0 16px #ff3b5c;transform-style:flat}
.hn-hand{position:absolute;width:90px;height:110px;transform-style:flat}
.hn-hand svg{position:absolute;left:0;top:0;overflow:visible}
.hn-shop{position:absolute;width:420px;height:440px;transform-style:flat}
.hn-shop svg{position:absolute;left:0;top:0;overflow:visible}
.hn-shop .sg{position:absolute;left:0;right:0;top:40px;text-align:center;font:900 52px/1.2 ${CJK};color:#1a0e02;white-space:nowrap}
.hn-bub{position:absolute;padding:22px 34px;border-radius:30px;border:5px solid #37cfd5;background:rgba(3,10,14,.95);font:900 52px/1.2 ${CJK};color:#e8ebef;white-space:nowrap;box-shadow:0 0 30px rgba(55,207,213,.45);transform-style:flat}
.hn-bub b{color:#e4dd0e}
.hn-bub:after{content:'';position:absolute;left:70px;bottom:-34px;border:18px solid transparent;border-top:18px solid #37cfd5;border-left-width:6px}
.hn-qm{position:absolute;width:78px;height:78px;border-radius:50%;background:#e4dd0e;color:#1a1702;font:900 58px/78px ${CJK};text-align:center;box-shadow:0 0 20px #e4dd0e;transform-style:flat}
`);
  // ---- 构件
  const teeth = (h) => `<svg width="${(h * 0.9).toFixed(0)}" height="${h}" viewBox="0 0 90 100"><path d="M0 34 H86 V52 H76 V66 H64 V52 H54 V72 H42 V52 H30 V64 H18 V52 H0 Z" fill="#e4dd0e" style="filter:drop-shadow(0 0 8px rgba(228,221,14,.7))"/></svg>`;
  const plate = (p, h, txt = '138 **** 8899') => { const e = el('div', 'hn-plate', p, `<div class="bd">${txt}</div>${teeth(h)}`); e.style.setProperty('--h', h + 'px'); return e; };
  const lockSVG = (wd, c) => `<svg width="${wd}" height="${wd * 1.25}" viewBox="0 0 40 50"><path class="sh" d="M10 22 V14 A10 10 0 0 1 30 14 V22" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" style="transform-origin:30px 22px"/><rect class="bx" x="4" y="22" width="32" height="26" rx="6" fill="${c}"/></svg>`;
  const ICON = {
    pay: '¥', music: '♪',
    chat: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><path d="M8 10 H52 Q56 10 56 14 V38 Q56 42 52 42 H24 L12 52 V42 H8 Q4 42 4 38 V14 Q4 10 8 10 Z" fill="#04060c"/></svg>`,
    disk: (s) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60"><path d="M16 46 H46 A10 10 0 0 0 47 26 A14 14 0 0 0 20 22 A11 11 0 0 0 10 36 A6 6 0 0 0 16 46 Z" fill="#04060c"/></svg>`,
  };
  const icHTML = (k, s) => (typeof ICON[k] === 'function' ? ICON[k](s) : ICON[k]);
  const APPS = [['pay', '支付', C.red], ['chat', '社交', C.green], ['disk', '网盘', C.sky], ['music', '音乐App', C.red]];
  const HANDSVG = `<svg width="90" height="110" viewBox="0 0 90 110"><path d="M30 8 Q30 0 38 0 Q46 0 46 8 V48 L70 52 Q84 55 82 70 L76 100 Q74 108 64 108 H36 Q28 108 24 100 L8 70 Q4 62 12 60 Q18 58 24 66 L30 74 Z" fill="#ffb8de" stroke="#05060a" stroke-width="4" stroke-linejoin="round"/></svg>`;

  // 顶部标签
  const TABS = el('div', 'hn-tabs', S.world, '<b>我是新号主</b><b>我要换号</b><b>办新号</b>'); const TB = [...TABS.children];
  [C.cyan, C.orange, C.yellow].forEach((c, i) => TB[i].style.setProperty('--c', c));
  const SRC = K.src(S.world, '央视新闻 · 2026-01-23'); SRC.style.fontSize = '30px';

  // ---- A：新号主一键解绑
  const PH = el('div', 'hn-ph', S.world, `<div class="nt"></div><div class="sc"><div class="hd">运营商App</div><div class="pl"></div>
    <div class="rw"><div class="n">二次号码焕新</div><div class="bt">一键解绑</div></div>
    <div class="gh" style="top:466px"></div><div class="gh" style="top:518px;right:120px"></div></div>`);
  const PPL = plate(PH.querySelector('.pl'), 84), PRW = PH.querySelector('.rw'), PBT = PH.querySelector('.bt'), PHD = PH.querySelector('.hd');
  const ME = K.person(S.world, C.cyan, '新号主', true);
  const AP = APPS.map(([k, n, c]) => { const e = el('div', 'hn-app', S.world, `<div class="ic">${icHTML(k, 60)}</div><div class="nm">${n}</div><div class="lk">${lockSVG(26, C.orange)}手机号+验证码</div><div class="ok">解绑 ✓</div>`); e.style.setProperty('--c', c); return e; });
  const APLK = AP.map((e) => e.querySelector('.lk')), APOK = AP.map((e) => e.querySelector('.ok'));
  const WL = K.lines(S.world, 1600, 1800);
  const WAVE = [0, 1, 2, 3, 4].map(() => K.path(WL, 'M 0 0', C.green, 7));
  const HAND = el('div', 'hn-hand', S.world, HANDSVG);

  // ---- B：一证通查
  const QC = el('div', 'hn-q', S.world, `<div class="h"><svg width="70" height="70" viewBox="0 0 70 70"><circle cx="28" cy="28" r="20" fill="none" stroke="#3ef08a" stroke-width="7"/><path d="M43 43 L64 64" stroke="#3ef08a" stroke-width="9" stroke-linecap="round"/></svg>一证通查<span class="gv">工信部</span></div>
    <div class="f f1"><span class="k">手机号</span><span class="v v1"></span></div>
    <div class="f f2"><span class="k">身份证后6位</span><span class="v v2"></span></div>
    <div class="res"><span class="t">关联账号<b class="cn">0</b>个</span>${APPS.map(([k, , c]) => `<i style="background:${c}">${typeof ICON[k] === 'function' ? ICON[k](44).replace('<svg', '<svg style="margin-top:9px"') : ICON[k]}</i>`).join('')}<span class="sy">示意</span></div>`);
  const QF = [QC.querySelector('.f1'), QC.querySelector('.f2')], QV = [QC.querySelector('.v1'), QC.querySelector('.v2')], QRES = QC.querySelector('.res'), QCN = QC.querySelector('.cn'), QIC = [...QRES.querySelectorAll('i')];
  const BPL = plate(S.world, 104);
  const BNOTE = K.lb(S.world, C.orange, '注销之前 · 先查'); BNOTE.style.fontSize = '44px';
  const IDC = el('div', 'hn-id', S.world, `<div class="ln" style="top:34px;width:150px"></div><div class="ln" style="top:66px;width:110px"></div><div class="ln" style="top:98px;width:130px"></div><div class="av"></div><div class="nm">后6位 ******</div>`);
  const MG = el('div', 'hn-mg', S.world, `<svg width="220" height="220" viewBox="0 0 220 220"><circle cx="90" cy="90" r="66" fill="rgba(62,240,138,.12)" stroke="#3ef08a" stroke-width="14" style="filter:drop-shadow(0 0 12px #3ef08a)"/><path d="M140 140 L200 200" stroke="#3ef08a" stroke-width="24" stroke-linecap="round"/></svg>`);

  // ---- C：支付 → 社交 → 网盘
  const CD = APPS.slice(0, 3).map(([k, n, c], i) => { const e = el('div', 'hn-cd', S.world, `<div class="no">${'①②③'[i]}</div><div class="ic">${icHTML(k, 70)}</div><div class="nm">${n}</div><div class="lks">${lockSVG(70, C.orange)}</div>`); e.style.setProperty('--c', c); return e; });
  const CSH = CD.map((e) => e.querySelector('.sh')), CBX = CD.map((e) => e.querySelector('.bx'));
  const AR = [0, 1].map(() => el('div', 'hn-ar', S.world, '›'));
  const CUNB = K.lb(S.world, C.green, '① 先解绑'); CUNB.style.fontSize = '46px';
  const CDEL = K.lb(S.world, C.red, '② 再注销'); CDEL.style.fontSize = '46px';
  const CPL = plate(S.world, 96);
  const STP = el('div', 'hn-stp', S.world, '已注销');

  // ---- D：免密支付手动关
  const PAY = el('div', 'hn-pay', S.world, `<div class="h"><i>¥</i>支付App · 设置</div><div class="rw"><div class="n">免密支付</div><div class="hn-tg"><i></i></div></div>`);
  const PTG = PAY.querySelector('.hn-tg'), PRWD = PAY.querySelector('.rw');
  const YEN = [0, 1, 2, 3, 4, 5].map(() => el('div', 'hn-yen', S.world, '¥'));
  const HAND2 = el('div', 'hn-hand', S.world, HANDSVG);
  const DOK = K.bigc(S.world, C.green, '✓ 一定手动关'); DOK.style.fontSize = '60px';
  const DRED = K.lb(S.world, C.red, '免密支付'); DRED.style.fontSize = '44px';

  // ---- E：营业厅问一句
  const SHOP = el('div', 'hn-shop', S.world, `<svg width="420" height="440" viewBox="0 0 420 440"><rect x="20" y="20" width="380" height="120" rx="20" fill="#e6a047" style="filter:drop-shadow(0 0 18px rgba(230,160,71,.7))"/><path d="M20 140 H400 L380 180 H40 Z" fill="#b8742a"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${40 + i * 49} 180 q24 30 49 0" fill="${i % 2 ? '#e6a047' : '#1a0e02'}"/>`).join('')}<rect x="40" y="200" width="340" height="230" rx="10" fill="#0b0f1a" stroke="#e6a047" stroke-width="6"/><rect x="40" y="340" width="340" height="24" fill="#e6a047"/></svg><div class="sg">运营商 营业厅</div>`);
  const CLERK = K.person(S.world, C.orange, '营业员');
  const ME2 = K.person(S.world, C.cyan, '新号主', true);
  const BUB = el('div', 'hn-bub', S.world, '这是不是<b>二次号</b>？');
  const EPL = plate(S.world, 86);
  const QM = el('div', 'hn-qm', S.world, '？');

  // ---- 时间
  const t1 = a('s5_01'), t2 = a('s5_02'), t3 = a('s5_03'), t4 = a('s5_04'), t5 = a('s5_05'), t6 = a('s5_06'), e6 = b('s5_06');
  const T0 = t1 - 0.35, TE = a('s6_01') - 0.35;
  const tNew = w('s5_01', '新号主'), tApp = w('s5_01', '运营商App'), tRen = w('s5_01', '二次号码焕新'), tKey = w('s5_01', '一键解绑');
  const tSw = w('s5_02', '换号'), tBef = w('s5_02', '注销之前'), tCha = w('s5_02', '一证通查');
  const tNo = w('s5_03', '手机号'), tId = w('s5_03', '身份证后6位'), tRel = w('s5_03', '关联了多少账号');
  const tC = [w('s5_04', '支付'), w('s5_04', '社交'), w('s5_04', '网盘')], tUnb = w('s5_04', '先解绑'), tDel = w('s5_04', '再注销');
  const tMm = w('s5_05', '免密支付'), tMan = w('s5_05', '手动关掉');
  const tNewN = w('s5_06', '办新号'), tClk = w('s5_06', '营业员'), tTwo = w('s5_06', '二次号');
  const tPress = tKey + 0.15, tOff = tMan - 0.05;
  const tOK = [0, 1, 2, 3].map((i) => tPress + 0.3 + i * 0.18);
  const tU = [0, 1, 2].map((i) => tUnb + i * 0.28);
  K.HITS.push([t1 + 0.05, 0.3], [tPress, 0.3], [tCha, 0.3], [tRel + 0.3, 0.3], [tUnb, 0.25], [tDel + 0.25, 0.4], [tOff, 0.35], [tTwo, 0.3]);
  const STEP = [t1, t2, t6];
  const sp = (t, t0, f = 2.4) => Math.min(1, springIn(t, t0, { freq: f }));
  const sp2 = (t, t0, f = 2.4) => springIn(t, t0, { freq: f });

  S.update = (t) => {
    K.cam(S, FX.poseTrack([[T0, { dist: -90, yaw: 5, pitch: 6 }], [t1 + 0.5, { dist: 10, yaw: -2, pitch: 4 }, 'inOutSine'], [tKey, { dist: 50, yaw: 3, pitch: 5 }, 'inOutSine'],
      [t2 + 0.3, { dist: -30, yaw: -3, pitch: 6 }, 'inOutSine'], [tCha + 0.3, { dist: 30, yaw: 2, pitch: 4 }, 'inOutSine'], [tId, { dist: 0, yaw: -3, pitch: 6 }, 'inOutSine'],
      [tRel + 0.6, { dist: 55, yaw: 2, pitch: 4 }, 'inOutSine'], [t4 + 0.3, { dist: -30, yaw: -2, pitch: 7 }, 'inOutSine'], [tDel + 0.3, { dist: 20, yaw: 1, pitch: 4 }, 'inOutSine'],
      [t5 + 0.2, { dist: 0, yaw: -3, pitch: 5 }, 'inOutSine'], [tOff + 0.3, { dist: 60, yaw: 2, pitch: 4 }, 'inOutSine'], [t6 + 0.3, { dist: -30, yaw: 4, pitch: 6 }, 'inOutSine'],
      [tTwo + 0.3, { dist: 25, yaw: -1, pitch: 4 }, 'inOutSine'], [TE, { dist: 20, yaw: 2, pitch: 5 }, 'inOutSine']], t), t, 5506, 1.0);
    S.bd.update(t, 0);
    // 标签
    let cur = 0; for (let i = 0; i < 3; i++) if (t >= STEP[i] - 0.15) cur = i;
    TB.forEach((e, i) => { const c = i === cur ? 'on' : i < cur ? 'ok' : ''; if (e.className !== c) e.className = c; });
    K.pc(TABS, { x: 0, y: -540, z: lerp(-300, 20, sp(t, T0, 1.8)), s: 1 + 0.05 * FX.pulse(t, STEP[cur], 0.05, 0.3), o: smooth(T0 - 0.05, T0 + 0.2, t) });
    K.pc(SRC, { x: 300, y: 370, z: 30, o: smooth(T0, T0 + 0.3, t) });

    // ---- A
    const oA = ap(t, T0, t2 + 0.15, 0.3);
    const PX = -200, PY = -60;
    const pk = sp(t, T0 - 0.1, 1.6);
    K.pc(PH, { x: PX, y: PY, z: lerp(-500, 0, pk), ry: lerp(-18, 8, smooth(T0, t2, t)), s: 0.95, o: oA });
    PHD.style.boxShadow = `0 0 ${(30 * FX.pulse(t, tApp, 0.05, 0.4)).toFixed(1)}px #e6a047`;
    const rk = t >= tRen - 0.1; PRW.style.borderColor = rk ? C.green : '#26324a'; PRW.style.transform = `scale(${rk ? lerp(1.12, 1, sp(t, tRen - 0.1, 2.6)).toFixed(3) : 1})`;
    const pr = FX.pulse(t, tPress, 0.06, 0.25); PBT.style.transform = `scale(${(1 - 0.12 * pr).toFixed(3)})`; PBT.style.background = t > tPress ? '#9dffc4' : '#3ef08a';
    const mk = sp(t, tNew - 0.1, 2.2);
    K.pc(ME, { x: -400, y: 250, z: lerp(-200, 80, mk), s: lerp(1.3, 0.85, mk), o: oA * smooth(tNew - 0.15, tNew, t) });
    // 手指按按钮
    const hk = E.outCubic(smooth(tRen + 0.2, tPress, t)), hb = E.inOutCubic(smooth(tPress + 0.25, tPress + 0.8, t));
    K.pc(HAND, { x: lerp(-60, PX + 40, hk) + lerp(0, 200, hb), y: lerp(330, PY + 180, hk) + lerp(0, 160, hb) + 10 * pr, z: 90, rz: -18, o: oA * smooth(tRen + 0.15, tRen + 0.35, t) * (1 - smooth(tPress + 0.6, tPress + 0.9, t)) });
    // App 列
    AP.forEach((e, i) => {
      const k = sp(t, tApp + 0.05 + i * 0.12, 2.2), ok = t >= tOK[i];
      K.pc(e, { x: 300, y: -350 + i * 160, z: lerp(-300, 0, k) + 40 * FX.pulse(t, tOK[i], 0.05, 0.3), s: 1, ry: -8, o: oA * smooth(tApp - 0.1 + i * 0.12, tApp + 0.1 + i * 0.12, t) });
      APLK[i].style.opacity = ok ? 0 : 1; APOK[i].style.opacity = ok ? 1 : 0;
      APOK[i].style.transform = `scale(${ok ? lerp(1.5, 1, sp(t, tOK[i], 2.8)).toFixed(3) : 1})`;
      e.style.borderColor = ok ? C.green : '';
    });
    // 扫描波
    FX.place(WL.e, { x: 0, y: 0, z: 10 });
    const cx = PX + 200, cy = PY - 40;
    WAVE.forEach((W, i) => {
      const u = (t - tPress) / 1.2 - i * 0.22;
      if (u <= 0 || u >= 1 || oA < 0.02) { W.p.style.opacity = 0; return; }
      const r = lerp(40, 620, E.outCubic(u)), a0 = -0.9, a1 = 0.9;
      W.p.setAttribute('d', `M ${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`);
      W.p.removeAttribute('stroke-dasharray'); W.p.style.opacity = (oA * (1 - u) * 0.9).toFixed(3);
    });

    // ---- B
    const oB = ap(t, t2 + 0.05, t4 - 0.1, 0.3);
    const bk = sp(t, t2 - 0.1, 1.8);
    K.pc(BPL, { x: lerp(-60, -150, smooth(tCha - 0.2, tCha + 0.3, t)), y: lerp(-150, -420, smooth(tCha - 0.2, tCha + 0.3, t)), z: lerp(-300, 40, bk), s: lerp(1.3, 0.85, smooth(tCha - 0.2, tCha + 0.3, t)), rz: -3, o: oB });
    const nk = sp(t, tBef - 0.1, 2.4);
    K.pc(BNOTE, { x: lerp(0, 280, smooth(tCha - 0.2, tCha + 0.3, t)), y: lerp(20, -410, smooth(tCha - 0.2, tCha + 0.3, t)), z: lerp(-100, 80, nk), s: lerp(1.5, 0.95, nk), rz: 4, o: oB * smooth(tBef - 0.15, tBef, t) });
    const qk = sp(t, tCha - 0.15, 1.9);
    K.pc(QC, { x: 0, y: -40, z: lerp(-400, 0, qk) + 25 * FX.pulse(t, tCha, 0.05, 0.3), rx: lerp(18, 0, qk), o: oB * smooth(tCha - 0.25, tCha + 0.05, t) });
    const v1 = '138 **** 8899', v2 = '******';
    const s1 = K.typed(v1, t, tNo, 20), s2 = K.typed(v2, t, tId + 0.1, 12);
    if (QV[0].textContent !== s1) QV[0].textContent = s1; if (QV[1].textContent !== s2) QV[1].textContent = s2;
    QF[0].className = 'f f1' + (t > tNo - 0.1 && t < tId ? ' on' : ''); QF[1].className = 'f f2' + (t > tId - 0.1 && t < tRel + 0.5 ? ' on' : '');
    const ik = sp(t, tId - 0.15, 2.2);
    K.pc(IDC, { x: -320, y: 250, z: lerp(-200, 90, ik), rz: lerp(-14, -6, ik), s: lerp(1.3, 1, ik) * 0.9, o: oB * smooth(tId - 0.2, tId, t) });
    // 放大镜扫过结果
    const mgu = smooth(tRel - 0.3, tRel + 0.8, t);
    K.pc(MG, { x: lerp(-380, 360, E.inOutSine(mgu)), y: 120 + 30 * Math.sin(mgu * Math.PI * 2), z: 120, s: 0.85, o: oB * smooth(tRel - 0.4, tRel - 0.2, t) * (1 - smooth(tRel + 0.8, tRel + 1.1, t)) });
    const rr = smooth(tRel - 0.2, tRel + 0.1, t);
    QRES.style.opacity = (0.25 + 0.75 * rr).toFixed(3);
    const n = Math.round(clamp((t - tRel) / 0.8, 0, 1) * 4); const ns = String(n); if (QCN.textContent !== ns) QCN.textContent = ns;
    QIC.forEach((e, i) => { const on = n > i; e.style.opacity = on ? 1 : 0.12; e.style.transform = `scale(${on ? lerp(1.5, 1, sp(t, tRel + i * 0.2, 2.8)).toFixed(3) : 0.8})`; });

    // ---- C
    const oC = ap(t, t4 - 0.3, t5 - 0.05, 0.3);
    CD.forEach((e, i) => {
      const k = sp2(t, tC[i] - 0.15, 2.0), done = t >= tU[i];
      K.pc(e, { x: -300 + i * 300, y: -170, z: lerp(-400, 0, Math.min(1, k)) + 50 * FX.pulse(t, tU[i], 0.05, 0.3), s: lerp(0.6, 1, Math.min(1, k)) * 0.92, ry: lerp(-30, 0, Math.min(1, k)), o: oC * smooth(tC[i] - 0.25, tC[i] - 0.05, t) });
      const uk = E.outBack ? E.outBack(smooth(tU[i], tU[i] + 0.3, t)) : smooth(tU[i], tU[i] + 0.3, t);
      CSH[i].style.transform = `translateY(${(-10 * uk).toFixed(1)}px) rotate(${(-40 * uk).toFixed(1)}deg)`;
      const lc = done ? C.green : C.orange; CSH[i].setAttribute('stroke', lc); CBX[i].setAttribute('fill', lc);
      e.style.borderColor = done ? C.green : '';
    });
    AR.forEach((e, i) => K.pc(e, { x: -150 + i * 300, y: -170, z: 30, o: oC * smooth(tC[i + 1] - 0.2, tC[i + 1], t) }));
    const uk2 = sp(t, tUnb - 0.1, 2.4);
    K.pc(CUNB, { x: -200, y: 60, z: lerp(-150, 80, uk2), s: lerp(1.5, 1, uk2), o: oC * smooth(tUnb - 0.15, tUnb, t) });
    const dk = sp(t, tDel - 0.1, 2.4);
    K.pc(CDEL, { x: 220, y: 60, z: lerp(-150, 80, dk), s: lerp(1.5, 1, dk), o: oC * smooth(tDel - 0.15, tDel, t) });
    const dead = smooth(tDel + 0.2, tDel + 0.5, t);
    K.pc(CPL, { x: 0, y: 220, z: lerp(-200, 20, sp(t, tUnb - 0.3, 1.8)), o: oC * smooth(tUnb - 0.4, tUnb - 0.1, t) });
    CPL.style.filter = `grayscale(${dead.toFixed(2)}) brightness(${lerp(1, 0.6, dead).toFixed(2)})`;
    const stk = sp2(t, tDel + 0.2, 2.6);
    K.pc(STP, { x: 40, y: 220, z: 80, rz: -10, s: t < tDel + 0.2 ? 2 : lerp(2.2, 1, Math.min(1, stk)), o: oC * smooth(tDel + 0.15, tDel + 0.25, t) });

    // ---- D
    const oD = ap(t, t5 - 0.2, t6 - 0.05, 0.25);
    const pk2 = sp(t, t5 - 0.2, 1.9);
    K.pc(PAY, { x: 0, y: -160, z: lerp(-400, 0, pk2) + 30 * FX.pulse(t, tOff, 0.05, 0.3), rx: lerp(18, 0, pk2), o: oD });
    const off = E.inOutCubic(smooth(tOff, tOff + 0.25, t));
    PTG.firstChild.style.left = lerp(90, 8, off).toFixed(1) + 'px';
    PTG.style.background = off > 0.5 ? '#4a5466' : C.red; PTG.style.boxShadow = off > 0.5 ? 'none' : `0 0 20px ${C.red}`;
    PRWD.style.borderColor = off > 0.5 ? C.green : C.red;
    YEN.forEach((e, i) => {
      const u = ((t - t5) * 0.9 + i / YEN.length) % 1, live = t < tOff + 0.1;
      K.pc(e, { x: 280 + (i % 3) * 70 - 70, y: -60 - u * 360, z: 60, s: 0.8 + 0.4 * FX.hash(i, 3), o: oD * (live ? smooth(0, 0.1, u) * (1 - smooth(0.7, 1, u)) : 0) });
    });
    const dr = sp(t, tMm - 0.1, 2.4);
    K.pc(DRED, { x: -230, y: -380, z: lerp(-100, 80, dr), s: lerp(1.5, 1, dr), rz: -5, o: oD * smooth(tMm - 0.15, tMm, t) });
    const h2 = E.outCubic(smooth(tMm + 0.1, tOff, t)), h2b = E.inOutCubic(smooth(tOff + 0.3, tOff + 0.8, t));
    K.pc(HAND2, { x: lerp(420, 230, h2) + lerp(0, 160, h2b), y: lerp(200, -40, h2) + lerp(0, 140, h2b), z: 100, rz: -20, o: oD * smooth(tMm, tMm + 0.2, t) * (1 - smooth(tOff + 0.6, tOff + 0.9, t)) });
    const ok2 = sp(t, tOff + 0.15, 2.4);
    K.pc(DOK, { x: 0, y: 140, z: lerp(-180, 110, ok2), s: lerp(1.5, 1, ok2), o: oD * smooth(tOff + 0.1, tOff + 0.25, t) });

    // ---- E
    const oE = smooth(t6 - 0.3, t6, t);
    const sk = sp(t, t6 - 0.3, 1.8);
    K.pc(SHOP, { x: 240, y: -150, z: lerp(-400, 0, sk), ry: lerp(25, -6, sk), s: 0.95, o: oE });
    const ck = sp(t, tClk - 0.15, 2.2);
    K.pc(CLERK, { x: 240, y: -20, z: lerp(-100, 30, ck), s: 0.8, o: oE * smooth(tClk - 0.25, tClk, t) });
    const mk2 = sp(t, tNewN - 0.1, 2.0);
    K.pc(ME2, { x: -330, y: 170, z: lerp(-200, 60, mk2), s: lerp(1.2, 0.95, mk2), o: oE * smooth(t6 - 0.2, t6 + 0.05, t) });
    const bb = sp2(t, tClk + 0.2, 2.2);
    K.pc(BUB, { x: -150, y: -330, z: lerp(-150, 110, Math.min(1, bb)), s: lerp(0.5, 1, Math.min(1, bb)) * (1 + 0.08 * FX.pulse(t, tTwo, 0.05, 0.3)), o: oE * smooth(tClk + 0.15, tClk + 0.3, t) });
    const ek = sp(t, tNewN, 2.0);
    K.pc(EPL, { x: lerp(-300, 20, E.inOutCubic(smooth(tNewN, tClk + 0.3, t))), y: lerp(20, 300, 0) + lerp(0, 0, 0) + 0, z: lerp(-200, 70, ek), rz: -3, s: 0.9, o: oE * smooth(tNewN - 0.1, tNewN + 0.1, t) });
    const qm = sp2(t, tTwo, 2.8);
    K.pc(QM, { x: 20, y: -75, z: 120, s: t < tTwo ? 0 : lerp(1.8, 1, Math.min(1, qm)) * (1 + 0.1 * Math.sin((t - tTwo) * 6)), o: oE * smooth(tTwo - 0.05, tTwo + 0.05, t) });
  };
});
