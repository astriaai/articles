import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import ArticleLanguages from '@site/src/components/ArticleLanguages';
import Content from '@site/src/content/he/schedule-instagram-week-astria.mdx';
import styles from './product-page-lookbook-agent.module.css';

const title = 'חיבור אינסטגרם ותזמון רילס לשבוע ב־Astria';
const description = 'מחברים את חשבון האינסטגרם, מפרסמים סרטון כריל או מתזמנים שבעה סרטונים לשבעה ימים. מדריך עם צילומי מסך וסרטון בעברית.';
const url = 'https://www.astria.ai/articles/he/schedule-instagram-week-astria/';
const cover = 'https://www.astria.ai/articles/img/instagram-week-guide/15-week-schedule.webp';

export default function HebrewInstagramSchedulingArticle() {
  return <Layout title={title} description={description}>
    <Head>
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content={cover} />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: title,
        description,
        url,
        mainEntityOfPage: url,
        inLanguage: 'he',
        datePublished: '2026-11-15',
        dateModified: '2026-11-18',
        author: {'@type': 'Organization', name: 'Astria'},
        image: cover,
      })}</script>
    </Head>
    <main className={styles.article} dir="rtl" lang="he">
      <ArticleLanguages slug="schedule-instagram-week-astria" language="he" />
      <article className="markdown">
        <header><h1>{title}</h1><p><time dateTime="2026-11-15">15 בנובמבר 2026</time> · צוות Astria</p></header>
        <MDXContent><Content /></MDXContent>
      </article>
    </main>
  </Layout>;
}
