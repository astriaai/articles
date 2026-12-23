import React from 'react';
import styles from './styles.module.css';

/** Tinted summary card for the top of an article. */
export default function Tldr({children}: {children: React.ReactNode}) {
  return (
    <section className={styles.card} aria-label="Summary">
      <p className={styles.label}>TL;DR</p>
      {children}
    </section>
  );
}
