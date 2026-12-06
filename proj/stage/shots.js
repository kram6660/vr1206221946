// window.SHOTS: scene order + start line (cut lands 0.35s before that line)
window.SHOTS = [
  { scene: 'hook', at: 0 },
  { scene: 'why', at: 's1_01', cut: { kind: 'gl', type: 'glitch', dur: 0.5 } },
  { scene: 'key', at: 's2_01', cut: { kind: 'dom', type: 'flip', dur: 0.7 } },
  { scene: 'cases', at: 's3_01', cut: { kind: 'gl', type: 'zoom', dur: 0.6 } },
  { scene: 'rev', at: 's3_08', cut: { kind: 'gl', type: 'whip', dur: 0.5 } },
  { scene: 'gov', at: 's4_01', cut: { kind: 'dom', type: 'cube', dur: 0.8 } },
  { scene: 'howto', at: 's5_01', cut: { kind: 'gl', type: 'zoom', dur: 0.6 } },
  { scene: 'end', at: 's6_01', cut: { kind: 'dom', type: 'coverflow', dur: 0.8 } },
];
