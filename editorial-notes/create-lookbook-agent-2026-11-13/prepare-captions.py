"""Keep native caption cues identical to the downloadable WebVTT chapters."""
import json, re
from pathlib import Path
root = Path(__file__).resolve().parents[2]
folder = root / 'static/video/create-lookbook-agent'
chapters = {}
def seconds(value):
    h, m, s = value.split(':')
    return int(h) * 3600 + int(m) * 60 + float(s)
for path in sorted(folder.glob('*.vtt')):
    cues = []
    for block in path.read_text().strip().split('\n\n')[1:]:
        timing, text = block.split('\n', 1)
        start, end = timing.split(' --> ')
        assert re.fullmatch(r'\d{2}:\d{2}:\d{2}\.\d{3}', start)
        cue = {'start': seconds(start), 'end': seconds(end), 'text': text}
        assert cue['end'] > cue['start'] >= 0
        cues.append(cue)
    chapters[path.stem] = cues
(folder / 'captions.json').write_text(json.dumps(chapters, ensure_ascii=False, indent=2) + '\n')
print({name: len(cues) for name, cues in chapters.items()})
