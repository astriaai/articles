import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function FeaturedLookbookBanner(): ReactNode {
  const articleUrl = useBaseUrl('/he/create-lookbook-agent-local-folders/', {absolute: true});
  const firstLook = useBaseUrl('/img/create-lookbook-agent/first-front.webp', {absolute: true});
  const secondLook = useBaseUrl('/img/create-lookbook-agent/manual-front.webp', {absolute: true});

  return (
    <section className={styles.banner} aria-labelledby="featured-lookbook-title">
      <div className={styles.body}>
        <h2 id="featured-lookbook-title">Create a lookbook with Astria Agent</h2>
        <p className={styles.description}>
          Start with one outfit, then connect a folder of product photos to build a lookbook for the whole collection.
        </p>
        <a href={articleUrl} className={styles.cta} hrefLang="he">
          Read the guide in Hebrew <span aria-hidden="true">→</span>
        </a>
      </div>
      <a href={articleUrl} className={styles.visual} tabIndex={-1} aria-hidden="true">
        <span className={styles.images}>
          <img src={firstLook} width="1792" height="2400" alt="" decoding="async" />
          <img src={secondLook} width="1792" height="2400" alt="" decoding="async" />
        </span>
      </a>
    </section>
  );
}
