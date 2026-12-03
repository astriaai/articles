"""Re-edit existing recordings/screenshots with Astria Gemini narration; no media generation."""
import json, pathlib, subprocess, re
ROOT=pathlib.Path('/Users/burg/git/articles')
NOTES=ROOT/'editorial-notes/instagram-week-guide'
TEMP=pathlib.Path('/tmp/instagram-gemini-audio')
OUT=ROOT/'static/video/instagram-week-guide'
beats=json.loads((NOTES/'gemini-narration-beats.json').read_text())
assets=json.loads((NOTES/'gemini-narration-assets.json').read_text())
original=json.loads((NOTES/'recorded-beats.json').read_text())
source=OUT/'weekly-instagram-walkthrough.mp4'
shots=ROOT/'static/img/instagram-week-guide'
stills={'plan':'06-agent-ideas.jpg','create':'07-agent-refinement.jpg',**{k:'09-wide-schedule.jpg' for k in ['type','caption','schedule','submit']}}
font='/System/Library/Fonts/Supplemental/Arial.ttf'
cues=[]; timeline=[]; cursor=0

def run(args):subprocess.run(args,check=True)
def duration(file):return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(file)]))
def stamp(t):
 ms=round(t*1000);return f'{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d}.{ms%1000:03d}'

for i,(b,a,o) in enumerate(zip(beats,assets,original)):
 audio=TEMP/a['file']; spoken=duration(audio); length=round(spoken+.65,3)
 start=(o['startWall']-original[0]['startWall'])/1000
 segment=TEMP/f'{i:02d}-segment.mp4'
 args=['ffmpeg','-y','-loglevel','error']
 if b['id'] in stills:
  args+=['-loop','1','-framerate','30','-i',str(shots/stills[b['id']])]
  vf=f'scale=1280:880:force_original_aspect_ratio=decrease,pad=1440:1000:(ow-iw)/2:(oh-ih)/2:color=0xf4f1ea,setsar=1'
 else:
  args+=['-ss',str(start),'-t',str(o['durationActual']),'-i',str(source)]
  vf=f'setpts={length/o["durationActual"]:.8f}*(PTS-STARTPTS),fps=30,tpad=stop_mode=clone:stop_duration=1'
 args+=['-i',str(audio),'-map','0:v:0','-map','1:a:0','-vf',vf,'-af','apad','-t',str(length),'-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-r','30','-c:a','aac','-ar','48000','-ac','1','-b:a','160k','-analyzeduration','10000000',str(segment)]
 run(args)
 # Snap caption boundaries toward detected speech pauses while preserving sentence order.
 detect=subprocess.run(['ffmpeg','-hide_banner','-i',str(audio),'-af','silencedetect=noise=-34dB:d=0.14','-f','null','-'],capture_output=True,text=True).stderr
 pauses=[float(v) for v in re.findall(r'silence_start: ([\d.]+)',detect)]
 chunks=re.split(r'(?<=[.!?])\s+',b['text']); total=sum(len(c.split()) for c in chunks)
 local=0; weight=0
 for j,chunk in enumerate(chunks):
  weight+=len(chunk.split()); target=spoken*weight/total
  options=[v for v in pauses if local+.5<v<spoken-.2 and abs(v-target)<1.0]
  end=spoken if j==len(chunks)-1 else min(options,key=lambda v:abs(v-target)) if options else target
  cues.append({'start':round(cursor+local,3),'end':round(cursor+end,3),'text':chunk})
  local=end
 timeline.append({'id':b['id'],'start':round(cursor,3),'duration':length,'prompt_id':a['prompt_id'],'audio_duration':spoken})
 cursor+=length
 print(b['id'],length,flush=True)

vtt='WEBVTT\n\n'+'\n\n'.join(f'{stamp(c["start"])} --> {stamp(c["end"])}\n{c["text"]}' for c in cues)+'\n'
vttfile=OUT/'weekly-instagram-walkthrough-gemini38.vtt';vttfile.write_text(vtt)
(OUT/'transcript-gemini38.txt').write_text('\n\n'.join(f'{stamp(t["start"])} — {b["id"].title()}\n{b["text"]}' for b,t in zip(beats,timeline))+'\n')
(TEMP/'concat.txt').write_text(''.join(f"file '{TEMP}/{i:02d}-segment.mp4'\n" for i in range(len(beats))))
# Normalize the assembled voice consistently; video is copied without a second re-encode.
run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',str(TEMP/'concat.txt'),'-i',str(vttfile),'-map','0:v:0','-map','0:a:0','-map','1:0','-c:v','copy','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-c:a','aac','-b:a','160k','-ar','48000','-c:s','mov_text','-metadata:s:s:0','language=eng','-movflags','+faststart',str(OUT/'weekly-instagram-walkthrough-gemini38.mp4')])
(NOTES/'gemini-timeline.json').write_text(json.dumps({'duration':cursor,'chapters':timeline,'captions':cues},indent=2)+'\n')
p=ROOT/'blog/schedule-instagram-week-astria.md'; s=p.read_text().replace('/04-schedule.webp','/09-wide-schedule.jpg')
s=s.replace('weekly-instagram-walkthrough.mp4','weekly-instagram-walkthrough-gemini38.mp4').replace('/transcript.txt','/transcript-gemini38.txt')
s=re.sub(r'  captions=\{\[.*?\]\}', '  captions={'+json.dumps(cues)+'}',s,flags=re.S)
s=s.replace('This previously recorded walkthrough illustrates the seven-photo scheduling option. It uses', 'This walkthrough combines existing screen recordings and fresh screenshots, narrated with Gemini 3.8 Flash TTS through Astria. It illustrates the seven-photo scheduling option using')
s=s.replace('Demonstration scheduling screen. Check', 'The wider posting window, captured in an isolated demo with publishing disabled. Check')
p.write_text(s)
print('Complete',cursor,flush=True)
