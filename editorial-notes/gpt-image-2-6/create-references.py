from pathlib import Path
import math, subprocess, json, hashlib, base64
root=Path(__file__).parent/'assets'
def save(name,body):
 svg='<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="3200" viewBox="0 0 1200 1600"><defs><linearGradient id="steel"><stop stop-color="#687579"/><stop offset=".25" stop-color="#f0f2ed"/><stop offset=".5" stop-color="#9ba9aa"/><stop offset=".8" stop-color="#f9faf8"/><stop offset="1" stop-color="#647275"/></linearGradient><linearGradient id="glass"><stop stop-color="#927348"/><stop offset=".15" stop-color="#eddbad"/><stop offset=".5" stop-color="#e6c47e"/><stop offset=".85" stop-color="#f1dfb3"/><stop offset="1" stop-color="#947340"/></linearGradient></defs><rect width="1200" height="1600" fill="#f4f1e9"/>'+body+'</svg>'
 (root/(name+'-source.svg')).write_text(svg)
 subprocess.run(['rsvg-convert',str(root/(name+'-source.svg')),'-o',str(root/(name+'-source.png'))],check=True)
def text(x,y,s,size=20,fill='#203e46',spacing=0):
 return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Arial" font-size="{size}" fill="{fill}" letter-spacing="{spacing}">{s}</text>'
shirt='<path d="M400 240 Q600 300 800 240 L1020 370 1110 610 930 700 840 560 850 1390 Q600 1430 350 1390 L360 560 270 700 90 610 180 370Z" fill="#fcfaf3" stroke="#c7c3b8" stroke-width="5"/><path d="M400 240 Q600 340 800 240 M355 1365 Q600 1400 845 1365 M110 580 L280 670 M920 670 L1090 580" fill="none" stroke="#d6d1c6" stroke-width="3"/>'
shirt+=text(600,460,'ASTRIA FIELD STUDIO',30,spacing=5)+text(600,505,'OBSERVATIONS / 026',14,spacing=3)
shirt+='<g fill="none" stroke="#284b51" stroke-width="2"><circle cx="600" cy="725" r="150"/><ellipse cx="600" cy="725" rx="95" ry="150"/><ellipse cx="600" cy="725" rx="38" ry="150"/><ellipse cx="600" cy="725" rx="150" ry="55"/><path d="M450 725H750 M470 650H730 M470 800H730"/><ellipse cx="600" cy="725" rx="205" ry="55" transform="rotate(-25 600 725)"/></g>'
shirt+=text(600,965,'THE ART OF PAYING ATTENTION',22,spacing=1)
for i,s in enumerate(['Follow the quiet lines between land and sea.','Collect the details that the hurried eye forgets.','Every small observation begins another story.']):shirt+=text(600,1010+i*28,s,14)
shirt+=text(460,1150,'EST. 2026',13,spacing=2)+text(740,1150,'SERIES No. 026',13,spacing=2)
save('shirt',shirt)
bottle='<rect x="480" y="330" width="240" height="220" rx="10" fill="#172d2d"/><path d="M500 350H700" stroke="#61736a" stroke-width="4"/><rect x="500" y="550" width="200" height="70" fill="url(#steel)"/><rect x="330" y="610" width="540" height="690" rx="54" fill="url(#glass)" stroke="#bda879" stroke-width="7"/><rect x="355" y="640" width="490" height="625" rx="40" fill="none" stroke="#f8eed8" stroke-width="8"/><rect x="405" y="795" width="390" height="335" fill="#faf7ed" stroke="#203e46" stroke-width="2"/>'
bottle+=text(600,865,'ASTRIA',35,spacing=8)+text(600,912,'ATELIER',17,spacing=5)+text(600,985,'NEROLI / 026',26,spacing=2)+text(600,1040,'EAU DE PARFUM',14,spacing=2)+text(600,1082,'50 ml · 1.7 fl oz',13)
save('perfume',bottle)
watch='<rect x="450" y="150" width="300" height="1300" rx="65" fill="#293e3e"/><rect x="469" y="170" width="262" height="1260" rx="50" fill="none" stroke="#869084" stroke-dasharray="7 8" stroke-width="3"/><path d="M405 565L435 460H765L795 565 M405 1035L435 1140H765L795 1035" fill="url(#steel)" stroke="#697778" stroke-width="5"/><rect x="895" y="770" width="65" height="60" rx="10" fill="url(#steel)"/><circle cx="600" cy="800" r="310" fill="url(#steel)" stroke="#697778" stroke-width="4"/><circle cx="600" cy="800" r="282" fill="#f5f0de" stroke="#394c4d" stroke-width="4"/>'
for i in range(60):
 a=math.radians(i*6); r1=250 if i%5 else 242;r2=263
 watch+=f'<line x1="{600+math.sin(a)*r1}" y1="{800-math.cos(a)*r1}" x2="{600+math.sin(a)*r2}" y2="{800-math.cos(a)*r2}" stroke="#263f41" stroke-width="{3 if i%5 else 6}"/>'
for i in range(1,13):
 a=math.radians(i*30);watch+=text(600+math.sin(a)*211,814-math.cos(a)*211,str(i),36)
watch+=text(600,708,'ASTRIA',25,spacing=4)+text(600,746,'FIELD TIMER',12,spacing=2)+text(600,914,'MANUAL WIND',12,spacing=1)+text(600,943,'SERIES 026',11,spacing=1)
watch+='<path d="M600 800L484 728" stroke="#203d41" stroke-width="16" stroke-linecap="round"/><path d="M600 800L758 704" stroke="#203d41" stroke-width="10" stroke-linecap="round"/><path d="M580 764L689 954" stroke="#ab4c37" stroke-width="4"/><circle cx="600" cy="800" r="13" fill="#203d41"/>'
save('watch',watch)
files=[]
for p in root.glob('*-source.png'):
 b=p.read_bytes(); files.append(dict(path=str(p.resolve()),byte_size=len(b),checksum=base64.b64encode(hashlib.md5(b).digest()).decode(),content_type='image/png'))
print(json.dumps(files))
