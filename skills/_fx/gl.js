// _fx/gl.js — WebGL compositor: shader transitions (gl-transitions interface) + film post (bloom, chromatic
// aberration, grain, vignette, flash). Deterministic: the only "random" input is the integer frame number.
// FXGL.create(canvas) -> { setTex('A'|'B', image), draw({tr:{type,p,frame,center,dir,color}|null, post:{...}}) }
(() => {
  const HEAD = `precision highp float;
uniform sampler2D from, to; uniform float progress, ratio, frame; uniform vec2 center, dir; uniform vec3 color;
varying vec2 vUv;
vec4 getFromColor(vec2 uv){ return texture2D(from, clamp(uv, 0.0, 1.0)); }
vec4 getToColor(vec2 uv){ return texture2D(to, clamp(uv, 0.0, 1.0)); }
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float ioc(float p){ return p < .5 ? 4.*p*p*p : 1. - pow(-2.*p + 2., 3.) / 2.; }
`;
  const TR = {
    none: `vec4 transition(vec2 uv){ return getFromColor(uv); }`,
    fade: `vec4 transition(vec2 uv){ return mix(getFromColor(uv), getToColor(uv), progress); }`,
    // DirectionalWarp (gl-transitions, pschroen) + streak blur along the warp + gold seam
    warp: `vec4 transition(vec2 uv){
      vec2 v = normalize(dir); v /= abs(v.x) + abs(v.y);
      float sm = 0.5; float d = v.x * .5 + v.y * .5;
      vec4 acc = vec4(0.); float sw = 0.;
      float bl = 0.05 * sin(3.14159 * progress);
      for (int i = 0; i < 10; i++) {
        float o = (float(i) / 9. - .5) * bl;
        float pr = clamp(progress + o, 0., 1.);
        float m = 1. - smoothstep(-sm, 0., v.x * uv.x + v.y * uv.y - (d - .5 + pr * (1. + sm)));
        acc += mix(getFromColor((uv - .5) * (1. - m) + .5), getToColor((uv - .5) * m + .5), m); sw += 1.;
      }
      vec4 c = acc / sw;
      float m0 = 1. - smoothstep(-sm, 0., v.x * uv.x + v.y * uv.y - (d - .5 + progress * (1. + sm)));
      c.rgb += color * exp(-pow((m0 - .5) / .08, 2.)) * .55 * sin(3.14159 * progress);
      return c; }`,
    // vertical / horizontal whip pan with 16-tap directional motion blur
    whip: `vec4 transition(vec2 uv){
      float e = ioc(progress); float bl = 0.32 * sin(3.14159 * progress);
      vec4 c = vec4(0.);
      for (int i = 0; i < 16; i++) {
        float s = e + (float(i) / 15. - .5) * bl;
        vec2 q = uv + dir * s; float along = dot(q, dir);
        c += along <= 1. ? getFromColor(fract(q)) : getToColor(fract(q - dir));
      }
      c /= 16.;
      float sp = sin(3.14159 * progress);
      float streak = pow(vnoise(vec2(dot(uv, vec2(dir.y, dir.x)) * 90., 0.5)), 6.) * sp;   // gold speed streaks
      c.rgb = c.rgb * (1. + .35 * sp) + color * (streak * .45 + .05 * sp);
      return c; }`,
    // seeded glitch: row shifts, RGB split, scanlines, row-wise switch to the new scene (seed = frame/2)
    glitch: `vec4 transition(vec2 uv){
      float amt = sin(3.14159 * progress); float seed = floor(frame / 2.);
      float rows = mix(12., 60., h21(vec2(seed, 1.)));
      float row = floor(uv.y * rows);
      float on = step(1. - amt * .9, h21(vec2(row + 3., seed)));
      float shift = (h21(vec2(row, seed)) - .5) * .22 * amt * on;
      float blockx = step(.82, h21(vec2(floor(uv.x * 6.), row + seed))) * on * amt * .06;
      vec2 q = vec2(fract(uv.x + shift + blockx), uv.y);
      float ca = .014 * amt + abs(shift) * .35;
      bool useTo = h21(vec2(row, seed + 9.)) < smoothstep(.15, .85, progress);
      vec3 col = useTo ? vec3(getToColor(q + vec2(ca, 0.)).r, getToColor(q).g, getToColor(q - vec2(ca, 0.)).b)
                       : vec3(getFromColor(q + vec2(ca, 0.)).r, getFromColor(q).g, getFromColor(q - vec2(ca, 0.)).b);
      col *= .9 + .1 * sin(uv.y * 1920. * 3.14159);
      col += color * amt * .35 * on * step(.9, h21(vec2(row * 7., seed)));
      return vec4(col, 1.); }`,
    // zoom-through: rush into 'center' with radial blur; the new scene slams back from 2.4x
    zoom: `vec4 transition(vec2 uv){
      float p = progress;
      float zf = mix(1., .18, smoothstep(0., .55, p));
      float zt = mix(2.4, 1., smoothstep(.45, 1., p));
      float b = .38 * sin(3.14159 * p);
      vec4 A = vec4(0.), B = vec4(0.);
      for (int i = 0; i < 14; i++) {
        float k = 1. - b * float(i) / 13.;
        A += getFromColor(center + (uv - center) * zf * k);
        B += getToColor(center + (uv - center) * zt * k);
      }
      A /= 14.; B /= 14.;
      float ca = .012 * sin(3.14159 * p);
      A.r = mix(A.r, getFromColor(center + (uv - center) * zf * (1. + ca)).r, .6);
      B.b = mix(B.b, getToColor(center + (uv - center) * zt * (1. - ca)).b, .6);
      vec4 c = mix(A, B, smoothstep(.42, .62, p));
      float flash = exp(-pow((p - .5) / .07, 2.));
      c.rgb += color * flash * .45;
      return c; }`,
    // luma wipe: a procedural luma map (fbm + diagonal ramp) is the matte; burning gold edge
    luma: `vec4 transition(vec2 uv){
      vec2 a = uv * vec2(ratio, 1.) * 5.;
      float n = .55 * vnoise(a) + .3 * vnoise(a * 2.1 + 7.) + .15 * vnoise(a * 4.3 + 3.);
      float lum = clamp(.55 * n + .45 * (1. - dot(uv, normalize(dir + 1e-4)) * .7), 0., 1.);
      float th = mix(-.12, 1.12, progress);
      float m = 1. - smoothstep(th - .03, th + .03, 1. - lum);
      float edge = exp(-pow((1. - lum - th) / .018, 2.));
      vec4 c = mix(getFromColor(uv), getToColor(uv), m);
      c.rgb += color * edge * .55 * sin(3.14159 * progress);
      return c; }`,
    // pixelate: blocks grow to ~40 px, swap at the middle, shrink back
    pixelate: `vec4 transition(vec2 uv){
      float d = min(progress, 1. - progress);
      float steps = 20.; float dist = steps > 0. ? ceil(d * steps) / steps : d;
      vec2 sq = 2. * dist / vec2(36. * ratio, 36.) * 1.0;
      vec2 p = dist > 0. ? (floor(uv / sq) + .5) * sq : uv;
      return mix(getFromColor(p), getToColor(p), smoothstep(.4, .6, progress)); }`,
    // iris portal: glowing ring opens from 'center', ring refracts the old scene
    iris: `vec4 transition(vec2 uv){
      vec2 d = (uv - center) * vec2(ratio, 1.); float r = length(d);
      float R = pow(progress, 2.0) * 1.7;
      float inside = 1. - smoothstep(R - .006, R, r);
      float ring = exp(-pow((r - R) / .014, 2.)) * sin(3.14159 * progress);
      vec2 n = d / max(r, 1e-4);
      vec2 warp = uv + vec2(n.x / ratio, n.y) * .035 * ring;
      vec4 t2 = getToColor(center + (uv - center) * mix(1.6, 1., progress));
      vec4 c = mix(getFromColor(warp), t2, inside);
      return c + vec4(color * ring * 2.2, 0.); }`,
    // particle dissolve: noise-threshold burn with glowing embers + drifting sparks lifting off the edge
    dust: `vec4 transition(vec2 uv){
      float p = progress; vec2 a = uv * vec2(ratio, 1.);
      float v = .55 * vnoise(a * 7.) + .25 * h21(floor(a * 90.)) + .2 * (1. - uv.y);
      float th = mix(-.15, 1.15, p);
      float keep = step(th, v);
      vec4 c = mix(getToColor(uv), getFromColor(uv), keep);
      float burn = exp(-pow((v - th) / .035, 2.)) * sin(3.14159 * min(1., p * 1.3));
      c.rgb += color * burn * 1.5;
      vec2 g = a * 42. + vec2(0., p * 16.); vec2 gi = floor(g), gf = fract(g) - .5;
      float hh = h21(gi), vs = .55 * vnoise((gi / 42.) * 7.) + .2;
      float spark = step(.8, hh) * smoothstep(.3, .0, length(gf)) * sin(3.14159 * p) * step(.0, th - v) * step(v, th + .25);
      c.rgb += color * spark * 1.3;
      return c; }`,
    // cube (gl-transitions Cube, gre) — a GPU alternative to the CSS cube
    cube: `const float persp = .7; const float unzoom = .3; const float reflection = .4; const float floating = 3.;
      vec2 project(vec2 p){ return p * vec2(1., -1.2) + vec2(0., -floating / 100.); }
      bool inBounds(vec2 p){ return all(lessThan(vec2(0.), p)) && all(lessThan(p, vec2(1.))); }
      vec4 bgColor(vec2 p, vec2 pfr, vec2 pto){ vec4 c = vec4(0., 0., 0., 1.); pfr = project(pfr);
        if (inBounds(pfr)) c += mix(vec4(0.), getFromColor(pfr), reflection * mix(1., 0., pfr.y));
        pto = project(pto); if (inBounds(pto)) c += mix(vec4(0.), getToColor(pto), reflection * mix(1., 0., pto.y)); return c; }
      vec2 xskew(vec2 p, float persp, float center){ float x = mix(p.x, 1. - p.x, center);
        return ((vec2(x, (p.y - .5 * (1. - persp) * x) / (1. + (persp - 1.) * x)) - vec2(.5 - abs(center - .5), 0.)) * vec2(.5 / abs(center - .5) * (center < .5 ? 1. : -1.), 1.) + vec2(center < .5 ? 0. : 1., 0.)); }
      vec4 transition(vec2 op){ float uz = unzoom * 2. * (.5 - abs(.5 - progress)); vec2 p = -uz * .5 + (1. + uz) * op;
        vec2 fromP = xskew((p - vec2(progress, 0.)) / vec2(1. - progress, 1.), 1. - mix(progress, 0., persp), 0.);
        vec2 toP = xskew(p / vec2(progress, 1.), mix(pow(progress, 2.), 1., persp), 1.);
        if (inBounds(fromP)) return getFromColor(fromP); else if (inBounds(toP)) return getToColor(toP); return bgColor(op, fromP, toP); }`,
  };
  const VS = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
  const BRIGHT = `precision highp float; uniform sampler2D src; uniform float thresh; varying vec2 vUv;
    void main(){ vec3 c = texture2D(src, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(thresh, thresh + .25, l), 1.); }`;
  const BLUR = `precision highp float; uniform sampler2D src; uniform vec2 stp; varying vec2 vUv;
    void main(){ vec3 c = texture2D(src, vUv).rgb * .2270270270;
      c += (texture2D(src, vUv + stp * 1.3846153846).rgb + texture2D(src, vUv - stp * 1.3846153846).rgb) * .3162162162;
      c += (texture2D(src, vUv + stp * 3.2307692308).rgb + texture2D(src, vUv - stp * 3.2307692308).rgb) * .0702702703;
      gl_FragColor = vec4(c, 1.); }`;
  const FINAL = `precision highp float; uniform sampler2D src, bloomA, bloomB; uniform float frame, ca, grain, vig, bloom, flash, ratio, lift;
    uniform vec3 flashColor, tint; varying vec2 vUv;
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){
      vec2 d = vUv - .5; float r2 = dot(d * vec2(ratio, 1.), d * vec2(ratio, 1.));
      vec2 off = d * ca * (0.4 + 2.2 * r2);
      vec3 c = vec3(texture2D(src, vUv + off).r, texture2D(src, vUv).g, texture2D(src, vUv - off).b);
      vec3 b = texture2D(bloomA, vUv).rgb * .65 + texture2D(bloomB, vUv).rgb * .55;
      c += b * bloom * tint;
      c += flashColor * flash;
      float v = smoothstep(.95, .2, length(d * vec2(ratio * 1.1, 1.)) );
      c *= mix(1., v, vig);
      c += lift * vec3(.010, .011, .014);
      float g = h21(gl_FragCoord.xy + vec2(frame * 13.7, frame * 7.1)) - .5;
      c += g * grain;
      gl_FragColor = vec4(c, 1.); }`;

  function create(canvas, { scale = 4 } = {}) {
    const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false });
    if (!gl) throw new Error('FXGL: no WebGL');
    const W = canvas.width, H = canvas.height, w = Math.round(W / scale), h = Math.round(H / scale);
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src.slice(0, 300)); return s; };
    const prog = (fs) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const progs = {}; for (const k in TR) progs[k] = prog(HEAD + TR[k] + '\nvoid main(){ gl_FragColor = transition(vUv); }');
    const pBright = prog(BRIGHT), pBlur = prog(BLUR), pFinal = prog(FINAL);
    const tex = (tw, th) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (tw) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); return t; };
    const fbo = (tw, th) => { const t = tex(tw, th), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w: tw, h: th }; };
    const T = { A: tex(), B: tex() };
    const F0 = fbo(W, H), F1 = fbo(w, h), F2 = fbo(w, h), F3 = fbo(w >> 1, h >> 1), F4 = fbo(w >> 1, h >> 1);
    const run = (p, target, uni, texs) => {
      gl.useProgram(p); gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.f : null); gl.viewport(0, 0, target ? target.w : W, target ? target.h : H);
      const loc = gl.getAttribLocation(p, 'p'); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      let unit = 0;
      for (const [name, t] of Object.entries(texs || {})) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(gl.getUniformLocation(p, name), unit); unit++; }
      for (const [name, v] of Object.entries(uni || {})) { const l = gl.getUniformLocation(p, name); if (l === null) continue; if (Array.isArray(v)) gl['uniform' + v.length + 'fv'](l, v); else gl.uniform1f(l, v); }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    return {
      gl,
      setTex(which, img) { gl.bindTexture(gl.TEXTURE_2D, T[which]); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); },
      draw({ tr = null, post = {} } = {}) {
        const type = tr && progs[tr.type] ? tr.type : 'none';
        run(progs[type], F0, { progress: tr ? tr.p : 0, ratio: W / H, frame: post.frame || 0, center: tr?.center || [0.5, 0.5], dir: tr?.dir || [0, 1], color: tr?.color || [1.0, 0.82, 0.48] }, { from: T.A, to: type === 'none' ? T.A : T.B });
        const P = { bloom: 0.9, thresh: 0.55, ca: 0.004, grain: 0.05, vig: 0.55, flash: 0, flashColor: [1, 0.86, 0.55], tint: [1, 0.92, 0.78], lift: 1, ...post };
        run(pBright, F1, { thresh: P.thresh }, { src: F0.t });
        run(pBlur, F2, { stp: [1.6 / w, 0] }, { src: F1.t }); run(pBlur, F1, { stp: [0, 1.6 / h] }, { src: F2.t });
        run(pBlur, F3, { stp: [2.2 / (w >> 1), 0] }, { src: F1.t }); run(pBlur, F4, { stp: [0, 2.2 / (h >> 1)] }, { src: F3.t });
        run(pBlur, F3, { stp: [4.0 / (w >> 1), 0] }, { src: F4.t }); run(pBlur, F4, { stp: [0, 4.0 / (h >> 1)] }, { src: F3.t });
        run(pFinal, null, { frame: P.frame || 0, ca: P.ca, grain: P.grain, vig: P.vig, bloom: P.bloom, flash: P.flash, flashColor: P.flashColor, tint: P.tint, ratio: W / H, lift: P.lift }, { src: F0.t, bloomA: F1.t, bloomB: F4.t });
        gl.finish();
      },
    };
  }
  window.FXGL = { create, TRANSITIONS: Object.keys(TR) };
})();
