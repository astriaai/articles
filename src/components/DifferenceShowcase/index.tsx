import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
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

type Still = {src: string; alt: string; width: number; height: number};

/** Two stills side by side, cropped to one shape: before and after, or input and result. */
function Pair({images, labels = ['Before', 'After'], ratio}: {images: [Still, Still]; labels?: [string, string]; ratio: string}) {
  return (
    <div className={styles.pair}>
      {images.map((image, index) => (
        <div key={image.src}>
          <img {...image} loading="lazy" style={{aspectRatio: ratio}} />
          <span>{labels[index]}</span>
        </div>
      ))}
    </div>
  );
}

function Tile({title, note, wide, children}: {title: React.ReactNode; note?: string; wide?: boolean; children: React.ReactNode}) {
  return (
    <figure className={`${styles.tile} ${wide ? styles.wide : ''}`}>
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
      <Tile title="Scan the barcode" note="The code becomes the product’s name">
        <Clip src="/articles/video/higgsfield-magnific/barcode.mp4" poster="/articles/img/higgsfield-magnific/barcode.webp" width={560} height={840} label="Phone camera photographs a navy cap, then reads its barcode and names the item ABC-abc-1234" />
      </Tile>
      <Tile title="A week of Reels" note="Seven posts scheduled in a demo account">
        <img src="/articles/img/instagram-week-guide/16-week-ready.webp" alt="Astria list of seven Instagram Reels, one scheduled per day" width="528" height="644" loading="lazy" />
      </Tile>
      <Tile wide title="Back to the right product" note="Six images matched to two Shopify products">
        <img src="/articles/img/shopify-integration/upload-dialog.webp" alt="Astria upload window matching generated images to a canvas tote and a hoodie in a Shopify store" width="1560" height="1180" loading="lazy" />
      </Tile>
    </ClipGrid>
  ),
  tools: (
    <ClipGrid columns={2}>
      <Tile title={<Link to="/lynx-product-details/">Lynx</Link>} note="Corrects logos, prints and lettering from your product photo">
        <Pair ratio="7 / 6" images={[
          {src: '/articles/img/lynx/fashion-editorials/ball-field-detail-before.webp', alt: 'Sweatshirt crest with garbled lettering and a blurred shield', width: 556, height: 477},
          {src: '/articles/img/lynx/fashion-editorials/ball-field-detail-after.webp', alt: 'The same crest with readable Navy and Classic banners and a clear ship', width: 673, height: 577},
        ]} />
      </Tile>
      <Tile title={<Link to="/inpaint-faces/">Inpaint Faces</Link>} note="Brings the face closer to your reference photo">
        <Pair ratio="7 / 6" images={[
          {src: '/articles/img/inpaint-faces/identity-before-detail.webp', alt: 'Portrait close-up before the face pass', width: 700, height: 700},
          {src: '/articles/img/inpaint-faces/identity-after-detail.webp', alt: 'The same portrait after the face pass, with freckles and features closer to the reference', width: 700, height: 700},
        ]} />
      </Tile>
      <Tile title="Background" note="Recolors a studio backdrop and leaves the clothes alone">
        <Pair ratio="3 / 4" images={[
          {src: '/articles/img/higgsfield-magnific/background-before.webp', alt: 'Model in a red embroidered shirt and burgundy trousers on a beige backdrop', width: 720, height: 960},
          {src: '/articles/img/higgsfield-magnific/background-after.webp', alt: 'The same photo on a light grey backdrop', width: 720, height: 960},
        ]} />
      </Tile>
      <Tile title="Subject spacing" note="Adds room above and below a tight shot, without generating it again">
        <Pair ratio="3 / 4" images={[
          {src: '/articles/img/higgsfield-magnific/spacing-before.webp', alt: 'Model in a black dress with a burgundy handbag, close to the top and bottom of the frame', width: 720, height: 960},
          {src: '/articles/img/higgsfield-magnific/spacing-after.webp', alt: 'The same photo with more backdrop above the head and below the shoes', width: 720, height: 960},
        ]} />
      </Tile>
      <Tile title="Reference sheets" note="Group the model and outfit on one image when a video model limits references">
        <img src="/articles/img/higgsfield-magnific/reference-sheet.webp" alt="One sheet showing a model’s face, a black dress from front and back, and a burgundy handbag" width="1400" height="605" loading="lazy" />
      </Tile>
      <Tile title="Pose Studio" note="Pose a 3D mannequin, in sizes from Petite to 8XL">
        <Pair ratio="8 / 7" labels={['Mannequin', 'Photo']} images={[
          {src: '/articles/img/higgsfield-magnific/pose-mannequin.webp', alt: 'Grey 3XL mannequin standing in Pose Studio', width: 640, height: 567},
          {src: '/articles/img/higgsfield-magnific/pose-result.webp', alt: 'Generated photo of a woman with the same build and stance in an olive top and trousers', width: 640, height: 567},
        ]} />
      </Tile>
      <Tile wide title={<Link to="/design-capsule-collection-fashion-flats/">Garment Studio</Link>} note="Draw an editable fashion flat, then see it on a model">
        <img src="/articles/img/garment-studio/salt-index-collection.webp" alt="Flat drawings of a striped tee, navy trousers and red hoodie beside two photos of a model wearing them" width="2400" height="1110" loading="lazy" />
      </Tile>
    </ClipGrid>
  ),
  bulk: (
    <Clip src="/articles/video/higgsfield-magnific/bulk.mp4" poster="/articles/img/higgsfield-magnific/bulk.webp" width={1152} height={720} label="Editing one row of a lookbook table, running that row, then running all rows" />
  ),
};

/** One difference: short copy on the left, its proof on the right. A stacked one puts the proof below. */
export default function Difference({proof, stacked, children}: {proof: keyof typeof proofs; stacked?: boolean; children: React.ReactNode}) {
  return (
    <section className={`${styles.difference} ${stacked ? styles.stacked : ''}`}>
      <div className={styles.copy}>{children}</div>
      <div className={styles.media}>{proofs[proof]}</div>
    </section>
  );
}
