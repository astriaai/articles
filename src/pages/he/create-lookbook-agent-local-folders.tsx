import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import ArticleLanguages from '@site/src/components/ArticleLanguages';
import Content from '@site/src/content/he/create-lookbook-agent-local-folders.mdx';
import styles from './product-page-lookbook-agent.module.css';

const title = 'יצירת לוקבוק עם Claude: מלוק אחד לקולקציה שלמה';
const description = 'יוצרים לוקבוק ראשון, מצרפים תיקייה של קולקציה ועורכים את הטבלה של Astria Agent כדי להריץ תלבושת אחת או קולקציה שלמה.';
const url = 'https://www.astria.ai/articles/he/create-lookbook-agent-local-folders/';

export default function HebrewLookbookArticle() {
  return <Layout title={title} description={description}>
    <Head>
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content="https://www.astria.ai/articles/img/create-lookbook-agent/first-lookbook.webp" />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title,
        description, url, mainEntityOfPage: url, inLanguage: 'he', datePublished: '2026-11-15',
        dateModified: '2026-11-19', author: {'@type': 'Organization', name: 'Astria'},
        image: 'https://www.astria.ai/articles/img/create-lookbook-agent/first-lookbook.webp',
      })}</script>
    </Head>
    <main className={styles.article} dir="rtl" lang="he">
      <ArticleLanguages slug="create-lookbook-agent-local-folders" language="he" />
      <article className="markdown">
        <header><h1>{title}</h1><p><time dateTime="2026-11-15">15 בנובמבר 2026</time> · צוות Astria</p></header>
        <MDXContent><Content /></MDXContent>
      </article>
    </main>
  </Layout>;
}
