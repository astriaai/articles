"""Cuts the two screen recordings to the Phonon narration. usage: render.py WORKDIR AUDIODIR VOICE [beat,beat]"""
import sys,json,subprocess,os,wave,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageOps
sys.path.insert(0,os.path.dirname(__file__));from beats import B
W=sys.argv[1];A=sys.argv[2];V=sys.argv[3];ONLY=sys.argv[4].split(',') if len(sys.argv)>4 else None
H=os.path.dirname(os.path.abspath(__file__));N=json.load(open(H+'/narration.json'));WORDS=json.load(open(f'{A}/{V}-words.json'))
FPS=30;PX,PY,PW,PH=70,176,940,1704;K=PW/1260;TOP=190;ACC=(255,122,61)
SRC={'a':W+'/a/in.mp4','b':W+'/b/in.mp4'};R=W+'/res/';steps=list(dict.fromkeys(n['step'] for n in N))
HN='/System/Library/Fonts/HelveticaNeue.ttc';F=lambda s,i=1:ImageFont.truetype(HN,s,index=i)
def dur(id):
    w=wave.open(f'{A}/{V}-{id}.wav');return w.getnframes()/w.getframerate()
LEAD=.1
def wt(id,i,o):return LEAD+WORDS[id][i][2]+o
FILM=B['film4']['film']
def length(id):
    if id=='film4':return sum(b-a for a,b in FILM)
    return LEAD+dur(id)+B[id]['tail']
def frames(src,t0,t1,n):
    """n frames spread evenly over t0..t1 of a source."""
    if src=='f':f,vf=R+'film.mp4',f'fps=30,scale={PW}:1262:flags=lanczos';h=1262
    else:f,vf=SRC[src],f'fps=30,crop=1260:2284:0:{TOP},scale={PW}:{PH}:flags=area';h=PH
    p=subprocess.Popen(['ffmpeg','-v','error','-hwaccel','videotoolbox','-ss',f'{t0:.3f}','-t',f'{t1-t0+.2:.3f}','-i',f,'-vf',vf,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    sz=PW*h*3;k=-1;cur=None
    for i in range(n):
        want=int(round((t1-t0)*FPS*(i/max(1,n-1))))
        while k<want:
            b=p.stdout.read(sz)
            if len(b)<sz:break
            cur=np.frombuffer(b,np.uint8).reshape(h,PW,3);k+=1
        yield cur
    p.kill()
def cover(f,cx,z):
    im=np.array(ImageOps.exif_transpose(Image.open(R+f)).convert('RGB'));h,w=im.shape[:2]
    ch=h/z;cw=ch*PW/PH;x=min(max(cx*w-cw/2,0),w-cw);y=(h-ch)*.35
    M=np.float32([[PW/cw,0,-x*PW/cw],[0,PH/ch,-y*PH/ch]]);return cv2.warpAffine(im,M,(PW,PH),flags=cv2.INTER_AREA)
def label(im,x,y,t,s=34):
    p=Image.fromarray(im);d=ImageDraw.Draw(p,'RGBA');f=F(s);b=d.textbbox((0,0),t,font=f);d.rounded_rectangle([x,y,x+b[2]+36,y+s+26],16,fill=(0,0,0,185));d.text((x+18,y+11),t,font=f,fill='white');return np.array(p)
def compare():
    o=lambda f,b,s:np.array(ImageOps.exif_transpose(Image.open(R+f)).convert('RGB').crop(b).resize(s,Image.LANCZOS))
    s=(PW,846);im=np.zeros((PH,PW,3),np.uint8)
    im[:846]=o('ref2.jpg',(300,1300,2300,3100),s);im[858:]=o('cap.jpg',(440,885,1080,1461),s)
    return label(label(im,24,24,'Your scan'),24,882,'Campaign image')
def still(src,p):
    if src=='compare':return compare()
    return cover(src+'.jpg',.61 if src=='dawn' else .6,1+.05*p)
def m(r):return int(r[0]*K),int((r[1]-TOP)*K),int(r[2]*K),int((r[3]-TOP)*K)
def rmask(r,rad,soft):
    k=np.zeros((PH,PW),np.uint8);p=Image.fromarray(k);ImageDraw.Draw(p).rounded_rectangle(m(r),rad,fill=255);k=np.array(p)
    return (cv2.GaussianBlur(k,(0,0),soft) if soft else k).astype(np.float32)[...,None]/255
_c={}
def cm(*a):
    if a not in _c:_c[a]=rmask(*a)
    return _c[a]
def fx(im,e,a):
    im=im.astype(np.float32)
    if 'blur' in e:
        vf=cm((0,190,1260,1712),0,0);keep=np.clip(cm(e['blur'],30,9)+(cm((360,255,900,372),40,2) if 'toast' in e else 0)+cm((1105,235,1225,362),40,2),0,1)
        g=cv2.GaussianBlur(im,(0,0),24)*.62;q=vf*(1-keep);im=im*(1-q)+g*q
    if 'spot' in e:q=(1-cm(e['spot'],40,8))*.74*a;im=im*(1-q)
    if 'box' in e:
        x0,y0,x1,y1=m(e['box']);p=Image.fromarray(im.clip(0,255).astype(np.uint8));o=Image.new('RGBA',p.size,(0,0,0,0));ImageDraw.Draw(o).rounded_rectangle([x0,y0,x1,y1],22,outline=ACC+(int(255*a),),width=7)
        im=np.array(Image.alpha_composite(p.convert('RGBA'),o).convert('RGB')).astype(np.float32)
    return im.clip(0,255).astype(np.uint8)
def tap(im,x,y,dt):
    """dt = seconds relative to the tap."""
    if not -.55<dt<.42:return im
    cx,cy=x*K,(y-TOP)*K;s=2;o=Image.new('RGBA',(400*s,400*s),(0,0,0,0));d=ImageDraw.Draw(o);c=200*s
    def ring(r,al,w=0,fill=None):
        r*=s;d.ellipse([c-r,c-r,c+r,c+r],outline=ACC+(int(al),) if w else None,width=w*s,fill=fill)
    if dt<0:
        p=min(1,(dt+.55)/.25);r=62-14*max(0,min(1,(dt+.2)/.2));ring(r,0,0,(255,255,255,int(105*p)));ring(r,255*p,8)
    else:
        q=dt/.42;ring(48+75*q,255*(1-q),8);ring(48,0,0,ACC+(int(170*(1-q)),))
    o=o.resize((400,400),Image.LANCZOS);p=Image.fromarray(im).convert('RGBA');L=Image.new('RGBA',p.size,(0,0,0,0));L.paste(o,(int(cx)-200,int(cy)-200));return np.array(Image.alpha_composite(p,L).convert('RGB'))
def panel(id,only_last=False):
    b=B[id];D=length(id);n=round(D*FPS)
    if id=='film4':parts=[('f',x,y,None,{}) for x,y in FILM]
    else:parts=b['parts']
    t=0;last=None;e0={}
    for j,(src,t0,t1,until,e) in enumerate(parts):
        end=t+(t1-t0) if src=='f' else (wt(id,*until[1:]) if until else D)
        i0,i1=round(t*FPS),(n if j==len(parts)-1 else round(end*FPS));cnt=max(1,i1-i0)
        if only_last and j<len(parts)-1:t=end;e0=e;continue
        if only_last:it=[None]*(cnt-1)+[still(src,1) if src in('compare','dawn','blue') else list(frames(src,max(t0,t1-.05),t1,2))[-1]]
        elif src in('compare','dawn','blue'):
            it=(still(src,k/max(1,cnt-1)) for k in range(cnt)) if src!='compare' else [compare()]*cnt
        else:it=frames(src,t0,t1,cnt)
        for k,im in enumerate(it):
            if im is None:continue
            T=(i0+k)/FPS
            if src=='f':
                z=np.zeros((PH,PW,3),np.uint8);z[221:221+1262]=im;im=label(z,24,245,'Draft render',30)
            same=('spot' in e and (j==0 or 'spot' in e0)) or (j>0 and 'box' in e and e0.get('box')==e['box'])
            im=fx(im,e,1 if same else min(1,k/7) if not only_last else 1)
            for w,o,x,y in b.get('taps',[]):im=tap(im,x,y,T-wt(id,w,o))
            last=im
            if not only_last:yield im
        t=end;e0=e
    if only_last:yield last
def chrome(id):
    st=next(n['step'] for n in N if n['id']==id);i=steps.index(st);im=Image.new('RGB',(1080,1920),(17,17,19));d=ImageDraw.Draw(im);w=(PW-7*10)/8
    for k in range(8):
        x=PX+k*(w+10);d.rounded_rectangle([x,34,x+w,42],4,fill=ACC if k<=i else (62,62,68))
    d.rounded_rectangle([PX,72,PX+72,144],20,fill=ACC);d.text((PX+36,108),str(i+1),font=F(44),fill='white',anchor='mm');d.text((PX+98,109),st,font=F(54),fill='white',anchor='lm')
    return np.array(im)
PM=None
def render(id):
    ids=[n['id'] for n in N];i=ids.index(id);bg=chrome(id);pm=Image.new('L',(PW,PH),0);ImageDraw.Draw(pm).rounded_rectangle([0,0,PW-1,PH-1],44,fill=255);pm=np.array(pm).astype(np.float32)[...,None]/255
    prev=list(panel(ids[i-1],True))[-1] if i else None
    out=f'{W}/beats/{id}.mp4';p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-threads','3',out],stdin=subprocess.PIPE)
    c=0;base=bg[PY:PY+PH,PX:PX+PW].astype(np.float32)
    for im in panel(id):
        if prev is not None and c<6:q=(c+1)/7;im=(prev*(1-q)+im*q).astype(np.uint8)
        f=bg.copy();f[PY:PY+PH,PX:PX+PW]=(base*(1-pm)+im*pm).astype(np.uint8);p.stdin.write(f.tobytes());c+=1
    p.stdin.close();p.wait();assert p.returncode==0;return id,c
def assemble():
    t=0;cues=[];fl=[];mix=np.zeros(0,np.float32)
    for n in N:
        id=n['id'];c=round(length(id)*FPS);x=wave.open(f'{A}/{V}-{id}.wav');sr=x.getframerate();s=np.frombuffer(x.readframes(x.getnframes()),np.int16).astype(np.float32)/32768
        off=int((t+LEAD)*sr);need=int((t+c/FPS)*sr);mix=np.pad(mix,(0,max(0,need-len(mix))));mix[off:off+len(s)]+=s[:len(mix)-off]
        cues.append(dict(start=round(t+LEAD,2),end=round(t+LEAD+len(s)/sr+.15,2),text=n['text'],id=id,step=n['step']));fl.append(f"file '{W}/beats/{id}.mp4'");t+=c/FPS
    open(W+'/list.txt','w').write('\n'.join(fl));w=wave.open(W+'/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix.clip(-1,1)*32767).astype(np.int16).tobytes());w.close()
    json.dump(cues,open(W+'/timeline.json','w'),indent=1)
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',W+'/list.txt','-i',W+'/mix.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=7','-ar','48000','-c:v','h264_videotoolbox','-b:v','3200k','-maxrate','5000k','-bufsize','8000k','-profile:v','high','-pix_fmt','yuv420p','-g','60','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',W+'/out.mp4'],check=True);print('total',round(t,2))
if __name__=='__main__':
    os.makedirs(W+'/beats',exist_ok=True)
    for n in N:
        if n['id']!='open2':assert len(WORDS[n['id']])==len(n['text'].split()),(n['id'],WORDS[n['id']])
    with ProcessPoolExecutor(5) as ex:
        for r in ex.map(render,ONLY or [n['id'] for n in N]):print(*r,end='; ',flush=True)
    assemble()
