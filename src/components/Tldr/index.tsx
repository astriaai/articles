import React from 'react';
import styles from './styles.module.css';

/** Tinted summary card for the top of an article. */
export default function Tldr({title = 'TL;DR', label = 'Summary', children}: {title?: string; label?: string; children: React.ReactNode}) {
  return (
    <section className={styles.card} aria-label={label}>
      <p className={styles.label}>{title}</p>
      {children}
    </section>
  );
}
