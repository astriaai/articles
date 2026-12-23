import React, {useEffect, useRef} from 'react';

type Cue = {start: number; end: number; text: string};
type Props = {
  src: string; poster: string; label: string; captions: Cue[];
  captionLabel?: string; captionLanguage?: string; style?: React.CSSProperties; width?: number; height?: number;
  children?: React.ReactNode;
};

export default function WalkthroughVideo({src, poster, label, captions, captionLabel = 'English', captionLanguage = 'en', style, width, height, children}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackRef = useRef<TextTrack | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const attachCaptions = () => {
      // An external <track> during initialization makes iPhone Safari reject
      // even valid MP4s. Add native caption cues after metadata is available.
      const track = trackRef.current ?? video.addTextTrack('captions', captionLabel, captionLanguage);
      trackRef.current = track;
      const mode = track.mode;
      track.mode = 'hidden';
      while (track.cues?.length) track.removeCue(track.cues[0]);
      captions.forEach(({start, end, text}) => track.addCue(new VTTCue(start, end, text)));
      track.mode = mode;
    };
    video.addEventListener('loadedmetadata', attachCaptions);
    if (video.readyState >= 1) attachCaptions();
    return () => video.removeEventListener('loadedmetadata', attachCaptions);
  }, [captions, src, captionLabel, captionLanguage]);

  return (
    <video ref={videoRef} src={src} controls playsInline preload="metadata"
      poster={poster} aria-label={label} width={width} height={height}
      style={{width: '100%', borderRadius: '12px', ...style}}>
      {children}
    </video>
  );
}
