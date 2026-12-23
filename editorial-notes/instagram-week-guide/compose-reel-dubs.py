"""Fit the reviewed Gemini takes to the recorded Instagram walkthrough."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
from math import ceil
from pathlib import Path
import subprocess

notes = Path(__file__).resolve().parent
timing = json.loads((notes / 'gemini-reels-timing.json').read_text())
script = json.loads((notes / 'gemini-reels-script.json').read_text())
fps = 30


def ffmpeg(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, args)], check=True)


def count_frames(path):
    return int(subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0',
        '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', str(path),
    ], text=True))


def video_hash(path):
    result = subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', str(path), '-map', '0:v:0',
        '-c', 'copy', '-f', 'hash', '-hash', 'sha256', '-',
    ], text=True)
    return result.strip().removeprefix('SHA256=')


def stamp(seconds):
    ms = round(seconds * 1000)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02}.{ms % 1000:03}'


def compose(language, scene_sources, audio, destination):
    locale = timing['locales'][language]
    assert sha256(audio.read_bytes()).hexdigest() == locale['audio_sha256']
    assert [scene['id'] for scene in locale['scenes']] == [scene['id'] for scene in script]
    suffix = '' if language == 'en' else '-he'
    out = destination / f'connect-post-schedule-reels{suffix}'
    intermediate = destination / f'scenes-{language}'
    intermediate.mkdir(exist_ok=True)
    parts, cuts, cues = [], [], []
    current_frame = 0

    for index, (source, scene) in enumerate(zip(scene_sources, locale['scenes'], strict=True)):
        start, end = scene['start'], scene['end']
        source_frames = count_frames(source)
        scene_frames = max(source_frames, ceil((end - start + .32) * fps))
        duration = scene_frames / fps
        part = intermediate / f'{index:02}.mp4'
        ffmpeg(
            '-i', source, '-map', '0:v:0',
            '-vf', f'tpad=stop_mode=clone:stop={scene_frames - source_frames}',
            '-frames:v', scene_frames, '-c:v', 'libx264', '-preset', 'fast',
            '-crf', '19', '-threads', '4', '-pix_fmt', 'yuv420p', part,
        )
        parts.append(part)
        cuts.append(
            f'[1:a]atrim=start={start}:end={end},asetpts=PTS-STARTPTS,'
            f'apad,atrim=duration={duration:.6f}[a{index}]'
        )
        offset = current_frame / fps - start
        for cue in scene['cues']:
            cues.append({
                'start': round(cue['start'] + offset, 3),
                'end': round(cue['end'] + offset, 3),
                'text': cue['text'],
            })
        current_frame += scene_frames

    concat_path = intermediate / 'concat.txt'
    concat_path.write_text(''.join(f"file '{path.name}'\n" for path in parts))
    inputs = ''.join(f'[a{i}]' for i in range(len(parts)))
    cuts.append(f'{inputs}concat=n={len(parts)}:v=0:a=1,loudnorm=I=-16:TP=-1.5:LRA=8[audio]')
    ffmpeg(
        '-f', 'concat', '-safe', 0, '-i', concat_path, '-i', audio,
        '-filter_complex', ';'.join(cuts), '-map', '0:v:0', '-map', '[audio]',
        '-c:v', 'copy', '-c:a', 'aac', '-ac', 1, '-b:a', '128k', '-ar', 48000,
        '-metadata:s:a:0', 'language=' + ('eng' if language == 'en' else 'heb'),
        '-movflags', '+faststart', out.with_suffix('.mp4'),
    )
    out.with_suffix('.json').write_text(json.dumps(cues, ensure_ascii=False, indent=2) + '\n')
    out.with_suffix('.vtt').write_text('WEBVTT\n\n' + '\n\n'.join(
        f"{stamp(cue['start'])} --> {stamp(cue['end'])}\n{cue['text']}" for cue in cues
    ) + '\n')
    title = ('Connect Instagram, post one Reel, and schedule seven daily Reels'
             if language == 'en' else 'חיבור אינסטגרם, פרסום ריל אחד ותזמון שבעה רילס לשבוע')
    out.with_suffix('.txt').write_text(title + '\n\n' + '\n\n'.join(
        scene[language] for scene in script
    ) + '\n')
    print(language, round(current_frame / fps, 3), len(cues),
          sha256(out.with_suffix('.mp4').read_bytes()).hexdigest(), flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('scene_dir', type=Path, help='Directory containing the 14 captured scene clips')
    parser.add_argument('audio_dir', type=Path, help='Directory containing raw-en.mp3 and raw-he.mp3')
    parser.add_argument('output_dir', type=Path)
    args = parser.parse_args()
    scene_sources = [args.scene_dir / f'part-{i:02}.mp4'
                     for i in range(len(timing['scene_video_sha256']))]
    assert [video_hash(path) for path in scene_sources] == timing['scene_video_sha256']
    args.output_dir.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=2) as pool:
        jobs = [pool.submit(compose, language, scene_sources, args.audio_dir / f'raw-{language}.mp3',
                            args.output_dir) for language in ('en', 'he')]
        for job in jobs:
            job.result()


if __name__ == '__main__':
    main()
