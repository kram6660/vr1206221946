import json,re,os

_l=json.load(open('../voice/timeline.json')); TL={'lines':_l,'dur':146.226}
KW=[('二次放号','#ff3b5c'),('验证码','#e4dd0e'),('网盘','#4fc3f7'),('家庭合影','#ff6fb5'),('3年前','#e4dd0e'),('90天','#e4dd0e'),('一半','#e4dd0e'),('钥匙','#e6a047'),('李玟','#ff6fb5'),('网易云音乐','#ff3b5c'),('免密支付','#ff3b5c'),('6500多元','#e4dd0e'),('200','#e4dd0e'),('800多元','#e4dd0e'),('40元','#e4dd0e'),('催债','#ff3b5c'),('二次号码焕新','#3ef08a'),('工信部','#4fc3f7'),('2.5亿','#e4dd0e'),('10亿','#e4dd0e'),('258款','#e4dd0e'),('一证通查','#3ef08a'),('身份证后6位','#e4dd0e'),('支付','#ff3b5c'),('社交','#4fc3f7'),('解绑','#3ef08a'),('注销','#e6a047'),('数字身份','#b06cff')]
def color(s):
    pat='|'.join(re.escape(k) for k,_ in KW); m=dict(KW)
    return re.sub(pat,lambda x:f'<i style="color:{m[x.group(0)]}">{x.group(0)}</i>',s)
def chunks(text):
    parts=[p for p in re.findall(r'[^，；：。？！]+[，；：。？！]?',text) if p.strip()]
    out=[]
    for p in parts:
        p=p.strip()
        q=p.rstrip('，；：。！')
        while len(q)>15:
            cut=len(q)//2
            for d in range(0,6):
                for c in (cut+d,cut-d):
                    if 0<c<len(q) and q[c-1] in ' 、' : cut=c;break
                else: continue
                break
            asc=lambda ch: ch.isascii() and (ch.isalnum() or ch in '-_.@$/')
            if asc(q[cut-1]) and asc(q[cut]):   # never split inside an ASCII word (easytier-cli)
                l=cut
                while l>0 and asc(q[l-1]): l-=1
                r=cut
                while r<len(q) and asc(q[r]): r+=1
                cands=[c for c in (l,r) if 3<=c<=len(q)-2]
                if not cands: break
                cut=min(cands,key=lambda c:abs(c-len(q)//2))
            out.append(q[:cut].strip()); q=q[cut:].strip()
        out.append(q)
    merged=[]
    for c in out:
        if merged and (len(c)<5 or len(merged[-1])<5) and len(merged[-1])+len(c)<=16: merged[-1]=merged[-1]+'，'+c if not merged[-1].endswith('？') else merged[-1]+c
        else: merged.append(c)
    return merged
SUBS=[]
for x in TL['lines']:
    cs=chunks(x['text']); n=sum(len(c) for c in cs); t=x['a']; d=x['b']-x['a']
    for c in cs:
        dt=d*len(c)/n; SUBS.append([round(t,3),round(t+dt,3),color(c)]); t+=dt
secs={}
for x in TL['lines']: secs.setdefault(x['sec'],[x['a']-0.6]); secs[x['sec']].append(x['b'])
names={'0':'开场','1':'旧号','2':'钥匙','3':'真事','4':'有人管','5':'怎么办','6':'结尾'}
cols={'0':'#e6a047','1':'#4fc3f7','2':'#ff3b5c','3':'#b06cff','4':'#ff6fb5','5':'#37cfd5','6':'#3ef08a'}
ks=sorted(secs,key=int); CH=[]
for i,k in enumerate(ks):
    a=0 if i==0 else CH[-1][2]; b=TL['dur'] if i==len(ks)-1 else secs[ks[i+1]][0]
    CH.append([names[k],round(a,3),round(b,3),cols[k]])
src=open('overlay_p2p_tpl.js').read()
src=re.sub(r'const SUBS = .*?;\n','const SUBS = '+json.dumps(SUBS,ensure_ascii=False)+';\n',src,count=1,flags=re.S)
src=re.sub(r'const CH = .*?;\n','const CH = '+json.dumps(CH,ensure_ascii=False)+';\n',src,count=1,flags=re.S)
src=re.sub(r'tot = [0-9.]+','tot = %s'%TL['dur'],src)
src=src.replace("'没公网IP 怎么连回家'","'新号 登进陌生人账号'")
# chapter labels font smaller (7 segs)
open('overlay.js','w').write(src)
print(len(SUBS),max(len(re.sub('<[^>]+>','',s[2])) for s in SUBS)); print(CH)
