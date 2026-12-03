import json, pathlib, subprocess, re
root=pathlib.Path('tmp/instagram-guide'); out=pathlib.Path('/Users/burg/git/articles/static/video/instagram-week-guide'); out.mkdir(parents=True,exist_ok=True)
beats=json.loads((root/'recorded-beats.json').read_text()); epoch=json.loads((root/'video-epoch.json').read_text())['videoEpoch']
start=(beats[0]['startWall']-epoch)/1000
inputs=[]; filters=[]; labels=[]; cues=[]
for i,b in enumerate(beats):
 inputs+=['-i',str(root/f'{i:02d}.aiff')]
 duration=b['durationActual']; filters.append(f'[{i}:a]apad,atrim=duration={duration},asetpts=PTS-STARTPTS[a{i}]'); labels.append(f'[a{i}]')
 # Caption in short sentence chunks, with durations proportional to the spoken words.
 chunks=re.split(r'(?<=[.!?])\s+',b['text']); weights=[len(c.split()) for c in chunks]; total=sum(weights); cursor=(b['startWall']-beats[0]['startWall'])/1000
 spoken=b['duration']-1.1
 for chunk,w in zip(chunks,weights):
  length=spoken*w/total;cues.append({'start':round(cursor,3),'end':round(cursor+length,3),'text':chunk});cursor+=length
filters.append(''.join(labels)+f'concat=n={len(beats)}:v=0:a=1[a]')
subprocess.run(['ffmpeg','-y','-loglevel','error',*inputs,'-filter_complex',';'.join(filters),'-map','[a]','-ar','48000',str(root/'narration.wav')],check=True)
def stamp(s):
 ms=round(s*1000);return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}'
vtt='WEBVTT\n\n'+'\n\n'.join(f'{stamp(c["start"])} --> {stamp(c["end"])}\n{c["text"]}' for c in cues)+'\n'
(out/'weekly-instagram-walkthrough.vtt').write_text(vtt)
(root/'captions.json').write_text(json.dumps(cues,indent=2))
(out/'transcript.txt').write_text('\n\n'.join(f'{stamp((b["startWall"]-beats[0]["startWall"])/1000)} — {b["id"].title()}\n{b["text"]}' for b in beats)+'\n')
video=(root/'video-path.txt').read_text().strip(); duration=sum(b['durationActual'] for b in beats)
subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(start),'-i',video,'-i',str(root/'narration.wav'),'-i',str(out/'weekly-instagram-walkthrough.vtt'),'-map','0:v','-map','1:a','-map','2:s','-c:v','libx264','-preset','fast','-crf','21','-r','30','-g','30','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-c:s','mov_text','-metadata:s:s:0','language=eng','-movflags','+faststart','-t',str(duration),str(out/'weekly-instagram-walkthrough.mp4')],check=True)
print(json.dumps({'duration':duration,'trim_start':start,'chapters':[{ 'id':b['id'],'start':round((b['startWall']-beats[0]['startWall'])/1000,2)} for b in beats]}))
