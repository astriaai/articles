from pathlib import Path
import json,subprocess,concurrent.futures
R=Path(__file__).resolve().parent; A=R/'audio'; OUT=Path('static/video/create-lookbook-agent');OUT.mkdir(parents=True,exist_ok=True);TMP=Path('/private/tmp/lookbook-edit');TMP.mkdir(exist_ok=True)
I='static/img/create-lookbook-agent/';S='/private/tmp/lookbook-scenes/'
def duration(p):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(p)]))
# Crops select authentic UI controls and omit implementation wording outside them.
shots={
'01-create-lookbook':[
 ('img','/private/tmp/source-start-sample.jpg',None,0,None,'Start with Create Lookbook'),
 ('vid','/private/tmp/lookbook-source-native/page@4af0d0846ee650f96f03010c49d0a037.webm',(96,258,600,510),5,13.12,'Add a product page or worn reference photos'),
 ('img',I+'models.webp',None,0,None,'Choose and save your models'),
 ('img',I+'first-lookbook.webp',None,0,None,'Check the first lookbook'),
 ('vid',S+'review-lock/raw.mp4',(365,215,715,360),9,3.8,'Happy with the look? Lock it in'),
],
'02-add-one-look':[
 ('vid',S+'manual-upload/raw.mp4',(365,760,715,220),0,7.36,'Add one new look by hand'),
 ('vid',S+'manual-upload/raw.mp4',(365,760,715,220),7.36,10.28,'Keep the product views together'),
 ('vid',S+'manual-upload/raw.mp4',(365,760,715,220),17.64,5.6,'Ask for a preview before running'),
 ('vid',S+'manual-approve/raw.mp4',(380,65,1050,520),0,5.48,'Check the products and planned views'),
 ('img',I+'manual-lookbook.webp',None,0,None,'Review the new look'),
],
'03-folder-feedback':[
 ('img',I+'folder-guide.webp',None,0,None,'One folder for each look'),
 ('vid',S+'folder-connect/raw.mp4',(480,220,480,565),3.4,4.4,'Connect your collection folder'),
 ('vid',S+'collection-request/raw.mp4',(365,750,715,240),0,14.36,'Ask for the collection preview'),
 ('vid',S+'collection-approve/raw.mp4',(380,65,1050,800),0,10,'Check the model, shoes and poses'),
 ('vid',S+'feedback/raw.mp4',(365,750,715,240),0,None,'Give one specific change'),
 ('img',I+'correction.webp',None,0,None,'Run the changed shot again'),
]}
clips=json.loads((R/'narration-final.json').read_text())
def run(cmd):
 r=subprocess.run(cmd,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
 if r.returncode:raise RuntimeError(r.stderr.decode()[-2000:])
def render(job):
 clip,k,shot,text=job;typ,src,crop,start,span,title=shot;audio=A/f'{clip}-{k:02}.wav';d=duration(audio);dest=TMP/f'{clip}-{k:02}.mp4';titlefile=TMP/f'{clip}-{k:02}.txt';titlefile.write_text(title)
 if not Path(src).exists():return f'pending {dest.name}'
 if dest.exists() and dest.stat().st_size>10000:return 'ready '+dest.name
 cmd=['ffmpeg','-v','error','-y']
 if typ=='img':cmd+=['-loop','1','-i',src]
 else:cmd+=['-ss',str(start),'-t',str(span or d),'-i',src]
 header=TMP/f'{clip}-{k:02}.png'
 import html
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="140"><g font-family="Arial"><text x="60" y="69" font-size="34" fill="#232323">{html.escape(title)}</text><text x="60" y="110" font-size="17" fill="#68645d">ASTRIA / BOBO CHOSES WALKTHROUGH</text></g></svg>'
 run(['node','-e',"require('/Users/burg/git/astria-course/webinar-builder/node_modules/sharp')(Buffer.from(process.argv[1])).png().toFile(process.argv[2])",svg,str(header)])
 cmd+=['-i',str(audio),'-i',str(header)]
 connected=clip=='03-folder-feedback' and k==2
 if connected:cmd+=['-loop','1','-i',I+'folder-connected.webp']
 filters=[]
 if crop: x,y,w,h=crop;filters.append(f'crop={w}:{h}:{x}:{y}')
 if clip=='01-create-lookbook' and k==1:filters.append('crop=300:400:125:570')
 filters+=['scale=1320:700:force_original_aspect_ratio=decrease','pad=1440:900:(ow-iw)/2:140+(700-ih)/2:color=0xf5f3ef','setsar=1','fps=30']
 if typ=='vid':filters.append(f'tpad=stop_mode=clone:stop_duration={d}')
 graph='[0:v]'+','.join(filters)+'[v];'
 if connected:graph+='[3:v]scale=1100:700:force_original_aspect_ratio=decrease,pad=1440:900:(ow-iw)/2:140+(700-ih)/2:color=0xf5f3ef[c];[v][c]overlay=enable=\'gte(t,5)\'[v2];[v2][2:v]overlay=0:0[out]'
 else:graph+='[v][2:v]overlay=0:0[out]'
 cmd+=['-filter_complex',graph,'-map','[out]','-map','1:a','-t',str(d),'-c:v','libx264','-preset','fast','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',str(dest)];run(cmd);return dest.name
run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t','3',str(A/'03-folder-feedback-00.wav')])
render(('03-folder-feedback',0,('img',I+'collection-results.webp',None,0,None,'Review the collection'),' '))
jobs=[(c['name'],k+1,shots[c['name']][k],text) for c in clips for k,text in enumerate(c['beats'])]
with concurrent.futures.ThreadPoolExecutor(max_workers=3)as ex:
 for result in ex.map(render,jobs):print(result,flush=True)
def ts(t):
 ms=round(t*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}.{ms%1000:03}'
for c in clips:
 name=c['name'];parts=[TMP/f'{name}-{k+1:02}.mp4' for k in range(len(c['beats']))]
 if name=='03-folder-feedback':parts.insert(4,TMP/'03-folder-feedback-00.mp4')
 if not all(p.exists() for p in parts):continue
 f=TMP/(name+'.concat');f.write_text('\n'.join("file '"+str(p)+"'"for p in parts));run(['ffmpeg','-v','error','-y','-safe','0','-f','concat','-i',str(f),'-c','copy','-movflags','+faststart',str(OUT/(name+'.mp4'))]);vtt='WEBVTT\n\n';t=0
 for k,text in enumerate(c['beats']):
  if name=='03-folder-feedback' and k==4:t+=3
  d=duration(A/f'{name}-{k+1:02}.wav');sentences=text.split('. ');segment=d/len(sentences)
  for j,s in enumerate(sentences):vtt+=f'{ts(t+j*segment)} --> {ts(t+(j+1)*segment)}\n{s.rstrip(".")}.\n\n'
  t+=d
 (OUT/(name+'.vtt')).write_text(vtt)
 run(['ffmpeg','-v','error','-y','-ss',str({'01-create-lookbook':34,'02-add-one-look':34,'03-folder-feedback':46}[name]),'-i',str(OUT/(name+'.mp4')),'-frames:v','1',str(OUT/(name+'-poster.png'))]);print('assembled',name,t,flush=True)

# Normalize the joined chapters before publishing; stream-copying independently
# encoded segments leaves varying decoder/color settings in one MP4.
run(['python3',str(R/'encode-compatible.py')])

run(['python3',str(R/'prepare-captions.py')])
