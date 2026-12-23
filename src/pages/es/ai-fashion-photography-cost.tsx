import React from 'react';
import Head from '@docusaurus/Head';
import clsx from 'clsx';
import {HtmlClassNameProvider, ThemeClassNames} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import MDXContent from '@theme/MDXContent';
import ArticleLanguages from '@site/src/components/ArticleLanguages';
import Content from '@site/src/content/es/ai-fashion-photography-cost.mdx';
import styles from '@site/src/pages/he/product-page-lookbook-agent.module.css';

const title = '¿Cuánto cuesta la fotografía de moda con IA? Guía de precios para marcas de e-commerce';
const description = 'Cómo cobran los estudios la fotografía con modelo generada por IA: plantillas, avatares y precio por look, con un ejemplo de presupuesto y una comparación con una sesión tradicional.';
const url = 'https://www.astria.ai/articles/es/ai-fashion-photography-cost/';
const image = 'https://www.astria.ai/articles/img/covers/ai-fashion-photography-cost.webp';

export default function SpanishAiFashionPhotographyCostArticle() {
  return <HtmlClassNameProvider className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogPostPage)}>
    <BlogLayout title={title} description={description}>
    <Head>
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:image" content={image} />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title,
        description, url, mainEntityOfPage: url, inLanguage: 'es', datePublished: '2026-12-03',
        dateModified: '2026-12-03', author: {'@type': 'Organization', name: 'Astria'}, image,
      })}</script>
    </Head>
    <article className={styles.translatedPost} lang="es">
      <header><h1>{title}</h1><p><time dateTime="2026-12-03">3 de diciembre de 2026</time> · Equipo de Astria</p></header>
      <div className="markdown">
        <ArticleLanguages slug="ai-fashion-photography-cost" language="es" />
        <MDXContent><Content /></MDXContent>
      </div>
    </article>
    </BlogLayout>
  </HtmlClassNameProvider>;
}
