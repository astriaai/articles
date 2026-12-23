import React, {useEffect, useRef, useState} from 'react';
import styles from './styles.module.css';

type ClipProps = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
};

/** Silent looping thumbnail. Plays only while visible and never under reduced motion. */
function Clip({src, poster, label, width, height}: ClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByReader = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) pausedByReader.current = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!pausedByReader.current) video.play().catch(() => {});
    }, {threshold: 0.35});
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByReader.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={styles.clip}>
      <video ref={videoRef} src={src} poster={poster} aria-label={label} width={width} height={height}
        muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className={styles.toggle} onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'}: ${label}`}>
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4.5 2.5v11l9-5.5z" />}
        </svg>
      </button>
    </div>
  );
}

function ClipGrid({children, columns = 3}: {children: React.ReactNode; columns?: 2 | 3}) {
  return <div className={`${styles.grid} ${columns === 2 ? styles.two : ''}`}>{children}</div>;
}

function Tile({title, note, children}: {title: string; note?: string; children: React.ReactNode}) {
  return (
    <figure className={styles.tile}>
      {children}
      <figcaption><strong>{title}</strong>{note ? <span>{note}</span> : null}</figcaption>
    </figure>
  );
}

const proofs = {
  agent: (
    <Clip src="/articles/video/higgsfield-magnific/agent.mp4" poster="/articles/img/higgsfield-magnific/agent.webp" width={1152} height={720} label="Pasting a product link into Astria Agent, choosing a model and getting three lookbook shots" />
  ),
  skills: (
    <ClipGrid>
      <Tile title="Creator video" note="AI-generated creator video for a fictional label. Not a customer review.">
        <Clip src="/articles/video/higgsfield-magnific/creator.mp4" poster="/articles/img/higgsfield-magnific/creator.webp" width={480} height={854} label="Creator video: a woman talks to camera and holds up a burgundy handbag" />
      </Tile>
      <Tile title="Avatar" note="A new model face for your brand">
        <img src="/articles/img/higgsfield-magnific/avatar.webp" alt="AI-generated casting portrait of a dark-haired model in a white tank top" width="482" height="857" loading="lazy" />
      </Tile>
      <Tile title="Motion Design" note="Sale and launch teasers">
        <Clip src="/articles/video/higgsfield-magnific/motion-design.mp4" poster="/articles/img/higgsfield-magnific/motion-design.webp" width={480} height={854} label="Motion Design: a model moves large black letters around a white studio" />
      </Tile>
      <Tile title="Day in a Life" note="Campaign film">
        <Clip src="/articles/video/higgsfield-magnific/campaign-film.mp4" poster="/articles/img/higgsfield-magnific/campaign-film.webp" width={480} height={854} label="Day in a Life: a model in a striped sweater walks through Marseille" />
      </Tile>
      <Tile title="Making Of" note="Behind the scenes in the atelier">
        <Clip src="/articles/video/higgsfield-magnific/making-of.mp4" poster="/articles/img/higgsfield-magnific/making-of.webp" width={480} height={854} label="Making Of: a beaded tulle dress is sewn, then worn beside a red velvet chair" />
      </Tile>
      <Tile title="In the Bag" note="Product drop for social">
        <Clip src="/articles/video/higgsfield-magnific/in-the-bag.mp4" poster="/articles/img/higgsfield-magnific/in-the-bag.webp" width={480} height={854} label="In the Bag: hands lower fashion products into a branded shopping bag" />
      </Tile>
    </ClipGrid>
  ),
  team: (
    <Clip src="/articles/video/higgsfield-magnific/board.mp4" poster="/articles/img/higgsfield-magnific/board.webp" width={1152} height={720} label="Two people on the Astria Board with named cursors, then one joins the voice chat" />
  ),
  store: (
    <ClipGrid columns={2}>
      <Tile title="Back to the right product" note="Six images matched to two Shopify products">
        <img src="/articles/img/shopify-integration/upload-dialog.webp" alt="Astria upload window matching generated images to a canvas tote and a hoodie in a Shopify store" width="1560" height="1180" loading="lazy" />
      </Tile>
      <Tile title="A week of Reels" note="Seven posts scheduled in a demo account">
        <img src="/articles/img/instagram-week-guide/16-week-ready.webp" alt="Astria list of seven Instagram Reels, one scheduled per day" width="528" height="644" loading="lazy" />
      </Tile>
    </ClipGrid>
  ),
  details: (
    <ClipGrid columns={2}>
      <Tile title="Before Lynx">
        <img src="/articles/img/lynx/fashion-editorials/ball-field-detail-before.webp" alt="Sweatshirt crest with garbled lettering and a blurred shield" width="556" height="477" loading="lazy" />
      </Tile>
      <Tile title="After Lynx">
        <img src="/articles/img/lynx/fashion-editorials/ball-field-detail-after.webp" alt="The same crest with readable Navy and Classic banners and a clear ship" width="673" height="577" loading="lazy" />
      </Tile>
      <Tile title="Before Inpaint Faces">
        <img src="/articles/img/inpaint-faces/identity-before-detail.webp" alt="Portrait close-up before the face pass" width="700" height="700" loading="lazy" />
      </Tile>
      <Tile title="After Inpaint Faces">
        <img src="/articles/img/inpaint-faces/identity-after-detail.webp" alt="The same portrait after the face pass, with freckles and features closer to the reference" width="700" height="700" loading="lazy" />
      </Tile>
    </ClipGrid>
  ),
  bulk: (
    <Clip src="/articles/video/higgsfield-magnific/bulk.mp4" poster="/articles/img/higgsfield-magnific/bulk.webp" width={1152} height={720} label="Editing one row of a lookbook table, running that row, then running all rows" />
  ),
};

/** One difference: short copy on the left, its proof on the right. */
export default function Difference({proof, children}: {proof: keyof typeof proofs; children: React.ReactNode}) {
  return (
    <section className={styles.difference}>
      <div className={styles.copy}>{children}</div>
      <div className={styles.media}>{proofs[proof]}</div>
    </section>
  );
}
