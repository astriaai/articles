"""Generate native caption cues from the existing published WebVTT sources."""
import json
from pathlib import Path
root = Path(__file__).resolve().parents[2]
def seconds(value):
    h, m, s = value.split(':')
    return int(h) * 3600 + int(m) * 60 + float(s)
for relative in ['darkroom-color-match/indigo-denim', 'lynx/enable-lynx.en']:
    path = root / 'static/video' / (relative + '.vtt')
    cues = []
    for block in path.read_text().strip().split('\n\n')[1:]:
        timing, text = block.split('\n', 1)
        start, end = timing.split(' --> ')
        cue = {'start': seconds(start), 'end': seconds(end), 'text': text}
        assert cue['end'] > cue['start'] >= 0
        cues.append(cue)
    path.with_suffix('.json').write_text(json.dumps(cues, ensure_ascii=False, indent=2) + '\n')
    print(relative, len(cues))
