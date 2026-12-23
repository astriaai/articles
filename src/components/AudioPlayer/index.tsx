import React, {useRef, useState} from 'react';

import styles from './styles.module.css';

type AudioPlayerProps = {
  src: string;
  title: string;
  detail: string;
  // Loudness of the recording, one value per bar, 0 to 100.
  peaks: number[];
};

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

export function AudioPlayer({src, title, detail, peaks}: AudioPlayerProps): React.ReactElement {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const toggle = () => {
    const current = audio.current!;
    if (!current.paused) return current.pause();
    document.querySelectorAll('audio, video').forEach(other => (other as HTMLMediaElement).pause());
    void current.play();
  };

  return (
    <div className={styles.player}>
      <div className={styles.header}>
        <button type="button" className={styles.toggle} onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} ${title}`}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M8 5v14l11-7z'} />
          </svg>
        </button>
        <div>
          <div className={styles.title}>{title}</div>
          <div className={styles.detail}>{detail}</div>
        </div>
      </div>
      <div className={styles.track}>
        <div className={styles.bars} aria-hidden="true">
          {peaks.map((peak, index) => (
            <span
              key={index}
              className={duration > 0 && index / peaks.length < time / duration ? styles.played : styles.bar}
              style={{height: `${peak}%`}}
            />
          ))}
        </div>
        <input
          type="range"
          className={styles.seek}
          min={0}
          max={duration}
          step={0.1}
          value={time}
          aria-label={`Position in ${title}`}
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          onChange={event => {
            audio.current!.currentTime = Number(event.target.value);
            setTime(Number(event.target.value));
          }}
        />
      </div>
      <div className={styles.time}>
        <span>{clock(time)}</span>
        <span>{clock(duration)}</span>
      </div>
      <audio
        ref={element => {
          audio.current = element;
          // The browser can finish reading a cached file before React attaches its events.
          if (element && element.duration > 0) setDuration(element.duration);
        }}
        src={src}
        preload="metadata"
        onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
        onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </div>
  );
}

export function AudioPair({children}: {children: React.ReactNode}): React.ReactElement {
  return <div className={styles.pair}>{children}</div>;
}
