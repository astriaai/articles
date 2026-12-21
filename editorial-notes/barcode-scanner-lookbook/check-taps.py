"""Tiles the exported frames 0.15s before and 0.35s after every tap. usage: check-taps.py WORKDIR AUDIODIR VOICE OUT"""
import sys,os,subprocess;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import render as r,numpy as np
from PIL import Image,ImageDraw
t=0;q=[]
for n in r.N:
    i=n['id']
    for w,o,x,y in r.B[i].get('taps',[]):k=t+r.wt(i,w,o);q+=[(i,'-',k-.15),(i,'+',k+.35)]
    t+=round(r.length(i)*30)/30
ps=[subprocess.Popen(['ffmpeg','-v','error','-ss',f'{k:.3f}','-i',sys.argv[1]+'/out.mp4','-frames:v','1','-vf','scale=230:-1','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE) for *_,k in q]
ims=[Image.frombytes('RGB',(230,409),p.communicate()[0][:230*409*3]) for p in ps];C=11
S=Image.new('RGB',(C*234,-(-len(ims)//C)*413))
for j,(im,(i,s,k)) in enumerate(zip(ims,q)):
    d=ImageDraw.Draw(im);d.rectangle([0,0,110,13],fill='black');d.text((2,1),f'{i}{s} {k:.1f}',fill='yellow');S.paste(im,(j%C*234,j//C*413))
S.save(sys.argv[4])
