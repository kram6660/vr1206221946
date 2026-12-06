// nat_full main: EDL from window.SHOTS ([{scene, at:'lineId'|seconds, cut:{dur,kind:'gl'|'dom',type}}]); render(t) pure in t.
(() => {
  const { K } = window, { bell, rgb } = { bell: FX.bell, rgb: K.rgb };
  const ALT = location.search.includes('alt=1');
  const T = (x) => (typeof x === 'number' ? x : K.a(x) - 0.35);
  const shots = window.SHOTS.map((s, i) => ({ id: s.scene + i, scene: s.scene, a: i === 0 ? 0 : T(s.at) }));
  const cuts = window.SHOTS.slice(1).map((s, i) => ({ at: shots[i + 1].a, dur: (s.cut && s.cut.dur) || 0.6, kind: (s.cut && s.cut.kind) || 'gl', type: (s.cut && s.cut.type) || 'zoom' }));
  const EDL = { shots, cuts };
  window.EDL = EDL;
  for (const s of shots) if (!K.SC[s.scene]) K.def(s.scene, { acc: '#4fc3f7', acc2: '#e4dd0e', bg: '#050810' }, (S) => { const bd = K.backdrop(S.world, 3); const x = K.tag(S.world, '#ff3b5c', 'TODO ' + s.scene); S.update = (t) => { K.cam(S, { dist: 0 }, t, 1); bd.update(t); FX.place(x, { x: -200, y: 0, z: 0 }); }; });
  window.render = async (t) => {
    const st = FX.edl(EDL, t), c = st.cut;
    let show;
    if (c && c.kind === 'dom') show = [c.from.scene, c.to.scene];
    else if (c && c.kind === 'gl') show = [ALT ? c.to.scene : c.from.scene];
    else show = [st.shot.scene];
    for (const k in K.SC) { const on = show.includes(k), e = K.SC[k].el; e.style.display = on ? '' : 'none'; FX.T.reset(e, on); e.style.zIndex = ''; }
    for (const n of show) K.SC[n].update(t);
    if (K.PEND && K.PEND.length) await Promise.all(K.PEND.splice(0));
    if (c && c.kind === 'dom') {
      const A = K.SC[c.from.scene], B = K.SC[c.to.scene]; A.el.style.zIndex = '1'; B.el.style.zIndex = '2';
      (FX.T[c.type] || FX.T.flip)(A.el, B.el, c.p, { axis: 'Y' });
      for (const e of [A.el, B.el]) e.style.boxShadow = e.style.boxShadow.replace(/180,145,77/g, '79,195,247');
    }
    const frame = Math.round(t * 30), pk = Math.max(0, ...K.HITS.map(([t0, a]) => a * FX.pulse(t, t0, 0.03, 0.16)));
    const cb = c ? bell(c.p) : 0;
    const info = { post: { frame, flash: 0.35 * pk, flashColor: [1, 0.95, 0.9], bloom: 0.95 + 1.1 * pk + 0.5 * cb, thresh: 0.52, ca: 0.003 + 0.012 * cb + 0.008 * pk, grain: 0.045, vig: 0.55, tint: [1, 1, 1] }, gl: null };
    if (c && c.kind === 'gl') info.gl = { type: c.type, p: c.p, dir: [0, 1], color: rgb(K.SC[c.to.scene].acc), center: c.type === 'zoom' ? [0.68, 0.36] : [0.5, 0.5] };
    return info;
  };
  window.ready = false;
  window.addEventListener('load', () => { (document.fonts ? document.fonts.ready : Promise.resolve()).then(async () => { await window.render(0); window.ready = true; }); });
})();
