import React from 'react';
import styles from './styles.module.css';

const garments = [
  ['signal-hoodie', 'Signal hoodie', 'Navy hoodie with a cream TIDAL INDEX / SIGNAL 27 chest patch'],
  ['signal-cargo', 'Signal cargo trousers', 'Stone cargo trousers with a small rust COAST UNIT / STUDY 027 label'],
  ['current-sweatshirt', 'Current sweatshirt', 'Teal sweatshirt with a flying tern, orange sun and NORTH JETTY lettering'],
  ['current-trousers', 'Current track trousers', 'Rust trousers with repeated cream wave marks and navy diamonds'],
  ['breakwater-tee', 'Breakwater tee', 'Ecru T-shirt with a lighthouse print and FIELD RECORD 08 lettering'],
  ['breakwater-jeans', 'Breakwater jeans', 'Charcoal jeans with a tiny cream wave tab sewn at the coin pocket'],
];

export default function TidalIndexCapsule() {
  return (
    <ul className={styles.capsule} aria-label="Tidal Index garment references">
      {garments.map(([slug, name, alt]) => {
        const src = `/articles/img/lynx/tidal-index/${slug}.webp`;
        return (
          <li key={slug}>
            <figure>
              <a href={src}><img src={src} alt={alt} width={933} height={1250} loading="lazy" /></a>
              <figcaption>{name}</figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
