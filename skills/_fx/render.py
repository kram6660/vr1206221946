#!/usr/bin/env python3
# FX_FAST (default on, set FX_FAST=0 to disable): CDP jpeg optimizeForSpeed screenshots + final frame JPEG q95 -> ffmpeg mjpeg pipe. ~3x faster/worker; vs PNG path PSNR 45dB SSIM 0.984 (2026-12-02 laptop test).
"""_fx/render.py — render a deterministic render(t) stage through the WebGL post compositor.

  render.py STAGE.html OUT.mp4 --size 1080x1920 --fps 30 --duration 18.94 --audio mix.wav --workers 6 \
            --overlay /abs/path/overlay.js
  render.py STAGE.html shots/ --stills 0.5,3.7,9.05            # final-look PNG stills (QA), out = directory

Per frame:  main = STAGE.html  -> info = render(t) (JSON: {gl, post}) -> JPEG screenshot (layer A)
            if info.gl (a shader transition is active): alt = STAGE.html?alt=1 renders the *incoming* shot -> layer B
            post.html: WebGL transition(A, B, info.gl) + bloom / CA / grain / vignette / flash + DOM overlay -> PNG
The stage must be a pure function of t (fresh page per worker; a virtual clock may step forward only).
Browser: HyperFrames' pinned chrome-headless-shell (SwiftShader WebGL by default; --gpu vulkan uses the NVIDIA GPU).
"""
import argparse, base64, glob, json, os, pathlib, shutil, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
HS = sorted(glob.glob(os.path.expanduser('~/.cache/hyperframes/chrome/chrome-headless-shell/*/chrome-headless-shell-linux64/chrome-headless-shell')))
GPU = {'swiftshader': ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-angle=swiftshader'],
       'vulkan': ['--ignore-gpu-blocklist', '--use-angle=vulkan', '--enable-features=Vulkan,VulkanFromANGLE'],
       'egl': ['--ignore-gpu-blocklist', '--use-angle=gl-egl', '--enable-gpu']}


def url(arg, extra=''):
    path, _, query = arg.partition('?')
    q = '&'.join(x for x in (query, extra) if x)
    return pathlib.Path(path).resolve().as_uri() + (f'?{q}' if q else '')


class Frames:
    def __init__(self, p, a, W, H):
        kw = {'executable_path': os.environ['FX_CHROME']} if os.environ.get('FX_CHROME') else ({'executable_path': HS[-1]} if HS else {'channel': 'chrome'})
        self.b = p.chromium.launch(headless=True, args=GPU[a.gpu] + ['--allow-file-access-from-files', '--font-render-hinting=none'], **kw)
        self.a, self.W, self.H, self.alt = a, W, H, None
        self.main = self.page(url(a.stage))
        self.fast = os.environ.get('FX_FAST', '1') != '0'
        ov = f'&overlay={pathlib.Path(a.overlay).resolve().as_uri()}' if a.overlay else ''
        self.post = self.b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
        self.post.goto(url(os.path.join(HERE, 'post.html'), f'w={W}&h={H}{ov}'))
        self.post.wait_for_function('window.ready === true', timeout=60000)
        if not getattr(a, 'lazy_alt', False):
            self.alt = self.page(url(a.stage, 'alt=1'))

    def page(self, u):
        pg = self.b.new_page(viewport={'width': self.W, 'height': self.H}, device_scale_factor=1)
        pg.on('console', lambda m: m.type == 'error' and print('  [page]', m.text, file=sys.stderr))
        pg.goto(u)
        pg.wait_for_function("typeof window.render === 'function' && window.ready === true", timeout=180000)
        return pg

    def shot(self, pg, q):
        if not self.fast:
            return base64.b64encode(pg.screenshot(type='jpeg', quality=q)).decode()
        cdp = getattr(pg, '_fx_cdp', None)
        if cdp is None:
            cdp = pg._fx_cdp = pg.context.new_cdp_session(pg)
        return cdp.send('Page.captureScreenshot', {'format': 'jpeg', 'quality': q, 'optimizeForSpeed': True})['data']

    def frame(self, t):
        info = self.main.evaluate('t => window.render(t)', t) or {}
        A = self.shot(self.main, self.a.q)
        B = None
        if info.get('gl'):
            if self.alt is None:
                self.alt = self.page(url(self.a.stage, 'alt=1'))
            self.alt.evaluate('t => window.render(t)', t)
            B = self.shot(self.alt, self.a.q)
        self.post.evaluate('([t, i, a, b]) => window.compose(t, i, a, b)', [t, info, A, B])
        if self.fast:
            return base64.b64decode(self.shot(self.post, 95))
        return self.post.screenshot(type='png')


def seg_bad(seg, fps, thr):
    """Return share of sampled frames (4/s) whose mean luma > thr. A dark-theme video should be ~0."""
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', seg, '-vf', f'fps=4,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-f', 'null', '-'],
                       capture_output=True, text=True)
    ys = [float(l.split('=')[1]) for l in r.stdout.splitlines() if 'YAVG=' in l]
    return (sum(y > thr for y in ys) / len(ys)) if ys else 1.0, (max(ys) if ys else -1)


def worker(a, f0, f1, seg):
    W, H = map(int, a.size.lower().split('x'))
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(a.fps)] + (['-c:v', 'mjpeg'] if os.environ.get('FX_FAST', '1') != '0' else []) + ['-i', '-',
                           '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', str(a.crf), '-r', str(a.fps), seg], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        R = Frames(p, a, W, H)
        t0 = time.time()
        for i in range(f0, f1):
            ff.stdin.write(R.frame(a.start + i / a.fps))
            if (i - f0) % 30 == 0:
                print(f'  [{f0}-{f1}) frame {i} {time.time() - t0:.0f}s', flush=True)
        R.b.close()
    ff.stdin.close()
    if ff.wait() != 0:
        sys.exit('ffmpeg failed')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('stage'); ap.add_argument('out')
    ap.add_argument('--size', default='1080x1920'); ap.add_argument('--fps', type=int, default=30)
    ap.add_argument('--duration', type=float); ap.add_argument('--start', type=float, default=0.0)
    ap.add_argument('--audio'); ap.add_argument('--crf', type=int, default=15); ap.add_argument('--q', type=int, default=94)
    ap.add_argument('--workers', type=int, default=6); ap.add_argument('--overlay')
    ap.add_argument('--gpu', default='vulkan', choices=list(GPU)); ap.add_argument('--stills')
    ap.add_argument('--range', help='internal: f0,f1,segpath')
    ap.add_argument('--bright-max', dest='bright_max', type=float, default=200, help='segment QA: luma above this counts as blown-out/white')
    ap.add_argument('--bright-share', dest='bright_share', type=float, default=0.15, help='segment QA: max share of bright frames before re-render (light-theme videos: set 1)')
    a = ap.parse_args()
    W, H = map(int, a.size.lower().split('x'))
    if a.range:
        f0, f1, seg = a.range.split(',', 2); worker(a, int(f0), int(f1), seg); return
    if a.stills:
        os.makedirs(a.out, exist_ok=True)
        ts = sorted(float(x) for x in a.stills.split(','))
        with sync_playwright() as p:
            R = Frames(p, a, W, H)
            for t in ts:
                open(os.path.join(a.out, f't{t:06.2f}.png'), 'wb').write(R.frame(t)); print('still', t, flush=True)
            R.b.close()
        return
    frames = round(a.fps * a.duration)
    n = max(1, min(a.workers, 6, frames // a.fps or 1))
    cuts = [round(frames * k / n) for k in range(n + 1)]
    tmp = tempfile.mkdtemp(prefix='fx_render_')
    t0 = time.time(); procs = []
    for k in range(n):
        seg = os.path.join(tmp, f'seg{k:02d}.ts')
        cmd = ['nice', '-n', '10', sys.executable, os.path.abspath(__file__), a.stage, a.out, '--size', a.size, '--fps', str(a.fps), '--start', repr(a.start),
               '--crf', str(a.crf), '--q', str(a.q), '--gpu', a.gpu, '--range', f'{cuts[k]},{cuts[k + 1]},{seg}'] + (['--overlay', a.overlay] if a.overlay else [])
        log = open(os.path.join(tmp, f'seg{k:02d}.log'), 'w')
        procs.append((k, seg, subprocess.Popen(cmd, stdout=log, stderr=subprocess.STDOUT), log))
    print(f'{frames} frames, {n} workers, tmp {tmp}', flush=True)
    bad = []
    for k, seg, pr, log in procs:
        rc = pr.wait(); log.close()
        tries = 0
        while True:
            if rc != 0:
                print(open(log.name).read()[-3000:], file=sys.stderr)
            share, ymax = seg_bad(seg, a.fps, a.bright_max) if rc == 0 else (1.0, -1)
            if rc == 0 and share <= a.bright_share:
                print(f'  range {k} done at {time.time() - t0:.0f}s (luma max {ymax:.0f})', flush=True); break
            if tries >= 2:
                bad.append(k); print(f'  range {k} FAILED (rc {rc}, bright share {share:.2f})', flush=True); break
            tries += 1
            print(f'  range {k} bad (rc {rc}, {share:.0%} frames luma>{a.bright_max}, max {ymax:.0f}) -> re-render try {tries}', flush=True)
            cmd = ['nice', '-n', '10', sys.executable, os.path.abspath(__file__), a.stage, a.out, '--size', a.size, '--fps', str(a.fps), '--start', repr(a.start),
                   '--crf', str(a.crf), '--q', str(a.q), '--gpu', a.gpu, '--range', f'{cuts[k]},{cuts[k + 1]},{seg}'] + (['--overlay', a.overlay] if a.overlay else [])
            with open(log.name, 'w') as lg:
                rc = subprocess.run(cmd, stdout=lg, stderr=subprocess.STDOUT).returncode
    if bad:
        sys.exit(f'ranges {bad} failed; logs in {tmp}')
    lst = os.path.join(tmp, 'list.txt')
    open(lst, 'w').write(''.join(f"file '{s}'\n" for _, s, _, _ in procs))
    video = os.path.join(tmp, 'video.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', video], check=True)
    if a.audio:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', video, '-ss', str(a.start), '-i', a.audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                        '-af', 'apad', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', a.out], check=True)
    else:
        shutil.copy(video, a.out)
    got = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', a.out], capture_output=True, text=True).stdout.strip()
    shutil.rmtree(tmp)
    print(f'{a.out}: {got} frames ({"ok" if got == str(frames) else "MISMATCH " + str(frames)}), rendered in {time.time() - t0:.1f}s')


if __name__ == '__main__':
    main()
