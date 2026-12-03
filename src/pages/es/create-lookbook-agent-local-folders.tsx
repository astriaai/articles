import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import ArticleLanguages from '@site/src/components/ArticleLanguages';
import Content from '@site/src/content/es/create-lookbook-agent-local-folders.mdx';
import styles from '../he/product-page-lookbook-agent.module.css';

const title = 'Crea un lookbook con Claude: de un look a una colección completa';
const description = 'Crea tu primer lookbook en Astria, adjunta una carpeta con las prendas de tu colección y edita la tabla para generar las fotos de un look o de toda la colección.';
const url = 'https://www.astria.ai/articles/es/create-lookbook-agent-local-folders/';
const image = 'https://www.astria.ai/articles/img/create-lookbook-agent/first-lookbook.webp';

export default function SpanishLookbookArticle() {
  return <Layout title={title} description={description}>
    <Head>
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:image" content={image} />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title,
        description, url, mainEntityOfPage: url, inLanguage: 'es', datePublished: '2026-11-15',
        dateModified: '2026-11-30', author: {'@type': 'Organization', name: 'Astria'}, image,
      })}</script>
    </Head>
    <main className={styles.article} lang="es">
      <ArticleLanguages slug="create-lookbook-agent-local-folders" language="es" />
      <article className="markdown">
        <header><h1>{title}</h1><p><time dateTime="2026-11-15">15 de noviembre de 2026</time> · Equipo de Astria</p></header>
        <MDXContent><Content /></MDXContent>
      </article>
    </main>
  </Layout>;
}
