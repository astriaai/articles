"""Extract silent visual scenes from a fresh browser capture."""

import json
from pathlib import Path
import subprocess

work = Path('/tmp/instagram-video-guide')
recording = json.loads((work / 'recorded.json').read_text())
source = (work / 'video-path.txt').read_text().strip()

for index, scene in enumerate(recording['beats']):
    start = (scene['startWall'] - recording['videoEpoch']) / 1000
    subprocess.run([
        'ffmpeg', '-loglevel', 'error', '-y', '-ss', str(start), '-i', source,
        '-t', str(scene['durationActual']), '-map', '0:v:0',
        '-vf', 'crop=1392:1000:48:0,fps=30', '-c:v', 'libx264',
        '-preset', 'fast', '-crf', '21', '-g', '30', '-pix_fmt', 'yuv420p',
        str(work / f'part-{index:02}.mp4'),
    ], check=True)
