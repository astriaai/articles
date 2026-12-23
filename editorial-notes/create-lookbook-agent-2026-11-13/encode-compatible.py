"""Encode each edited chapter as one continuous Safari-compatible MP4 stream."""
from pathlib import Path
import subprocess, concurrent.futures, json
root=Path(__file__).resolve().parents[2]
folder=root/'static/video/create-lookbook-agent'
def encode(name):
 src=folder/(name+'.mp4');out=folder/(name+'-compatible.mp4')
 cmd=['ffmpeg','-v','error','-y','-i',str(src),'-map','0:v:0','-map','0:a:0','-map_metadata','-1',
 '-vf','scale=1152:720:in_range=auto:out_range=tv:out_color_matrix=bt709,format=yuv420p,fps=30,setsar=1',
 '-c:v','libx264','-preset','medium','-crf','18','-profile:v','baseline','-level:v','3.1','-pix_fmt','yuv420p',
 '-color_range','tv','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-tag:v','avc1',
 '-maxrate','4M','-bufsize','8M','-g','60','-fps_mode','cfr',
 '-c:a','aac','-profile:a','aac_low','-b:a','128k','-ar','48000','-ac','2','-af','aresample=async=1:first_pts=0',
 '-movflags','+faststart',str(out)]
 subprocess.run(cmd,check=True)
 def probe(p):return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
 original=probe(src);encoded=probe(out);video=next(x for x in encoded['streams'] if x['codec_type']=='video');audio=next(x for x in encoded['streams'] if x['codec_type']=='audio')
 assert video['pix_fmt']=='yuv420p' and video['profile']=='Constrained Baseline' and video['level']==31
 assert video['avg_frame_rate']=='30/1' and audio['codec_name']=='aac' and audio['profile']=='LC'
 assert abs(float(video['duration'])-float(original['format']['duration']))<0.2, 'Video timeline lost frames'
 assert abs(float(audio['duration'])-float(original['format']['duration']))<0.2, 'Audio timeline changed'
 print(out.name,flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:list(ex.map(encode,['01-create-lookbook','02-add-one-look','03-folder-feedback']))
