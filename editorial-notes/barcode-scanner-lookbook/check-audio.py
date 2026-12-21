"""Transcribes the exported video and compares it with the script and caption times. usage: check-audio.py VIDEO TIMELINE"""
import sys,json,re,subprocess,numpy as np
from concurrent.futures import ProcessPoolExecutor
n=lambda s:''.join(re.sub(r"[^a-z0-9]","",s.lower()))
def go(cs):
    from faster_whisper import WhisperModel
    m=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=3,local_files_only=True);o=[]
    for c in cs:
        a=max(0,c['start']-.1);p=subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(c['end']+.1-a),'-i',sys.argv[1],'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
        s,_=m.transcribe(np.frombuffer(p,np.int16).astype(np.float32)/32768);t=' '.join(x.text for x in s).strip();o.append((c['id'],n(t)==n(c['text']),c['text'],t))
    return o
if __name__=='__main__':
    C=json.load(open(sys.argv[2]));assert all(a['end']<=b['start']+.01 for a,b in zip(C,C[1:])),'cues overlap'
    with ProcessPoolExecutor(3) as ex:R=[r for g in ex.map(go,[C[i::3] for i in range(3)]) for r in g]
    for r in R:
        if not r[1]:print('MISMATCH',r)
    print(sum(r[1] for r in R),'of',len(R),'lines match')
