"""Prepare faithful web copies of the existing October 21 campaign example.

Run with the bundled Python/Pillow runtime. Download originals to the directory
passed as argv[1]; see provenance.json for their URLs. No generation or retouching.
"""
import hashlib
import json
import sys
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[2]
source = Path(sys.argv[1])
output = root / 'static/img/inpaint-faces'
output.mkdir(parents=True, exist_ok=True)
records = {}
for name in ('reference', 'before', 'after'):
    path = source / f'{name}-original'
    with Image.open(path) as opened:
        image = opened.convert('RGB')
        size = image.size
        if name == 'reference':
            image.save(output / 'identity-reference.webp', quality=92, method=6)
        else:
            # Shared frame dimensions; downsample the larger finished image only.
            image = image.resize((1776, 2368), Image.Resampling.LANCZOS)
            image.save(output / f'identity-{name}.webp', quality=92, method=6)
            # Identical coordinates in the matched display frames. Never upscale.
            image.crop((550, 150, 1250, 850)).save(
                output / f'identity-{name}-detail.webp', quality=94, method=6)
    records[name] = {'original_dimensions': list(size),
                     'sha256': hashlib.sha256(path.read_bytes()).hexdigest()}

# One still from the campaign's UI demonstration, with Identity selected.
with Image.open(source / 'controls') as animation:
    animation.seek(animation.n_frames - 1)
    animation.convert('RGB').save(output / 'identity-controls.webp', quality=95, method=6)

(Path(__file__).parent / 'asset-manifest.json').write_text(json.dumps({
    'sources': records,
    'comparison_frame_dimensions': [1776, 2368],
    'detail_crop_xyxy': [550, 150, 1250, 850],
    'detail_dimensions': [700, 700],
    'processing': 'WebP encoding, downsampling and matched crops only; no retouching or upscaling.'
}, indent=2) + '\n')
