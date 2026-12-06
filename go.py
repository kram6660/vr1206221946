import json,os,subprocess,sys,time,shutil
k=int(sys.argv[1]); C=json.load(open('cfg.json'))
F,J,P=C['frames'],C['jobs'],C['procs']
f0,f1=F*k//J,F*(k+1)//J
R=os.path.abspath('.'); os.makedirs('out',exist_ok=True)
env=dict(os.environ,FX_CHROME=shutil.which('google-chrome') or '/usr/bin/google-chrome')
cuts=[f0+(f1-f0)*i//P for i in range(P+1)]
def run(i):
    seg=f'{R}/out/p{i}.ts'
    cmd=[sys.executable,f'{R}/skills/_fx/render.py','stage/stage.html','x.mp4','--fps','30','--crf','18','--gpu','swiftshader','--overlay',f'{R}/proj/stage/overlay.js','--range',f'{cuts[i]},{cuts[i+1]},{seg}']
    return subprocess.Popen(cmd,cwd=f'{R}/proj',env=env)
t0=time.time()
ps=[run(i) for i in range(P) if cuts[i+1]>cuts[i]]
bad=[i for i,p in enumerate(ps) if p.wait()!=0]
for i in bad:  # one retry
    if run(i).wait()!=0: sys.exit(f'part {i} failed')
segs=[f'out/p{i}.ts' for i in range(len(ps))]
open('out/l.txt','w').write(''.join(f"file '{os.path.basename(s)}'\n" for s in segs))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','out/l.txt','-c','copy',f'out/c{k:03d}.ts'],check=True)
for s in segs: os.remove(s)
os.remove('out/l.txt')
print(f'job {k}: frames {f0}-{f1} in {time.time()-t0:.0f}s')
