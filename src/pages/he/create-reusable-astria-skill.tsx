import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import ArticleLanguages from '@site/src/components/ArticleLanguages';
import Content from '@site/src/content/he/create-reusable-astria-skill.mdx';
import styles from './product-page-lookbook-agent.module.css';

const title = 'איך יוצרים Skill לשימוש חוזר ב־Astria';
const description = 'יוצרים סרטון מאץ׳ קאט, משפרים אותו עם הסוכן, הופכים את התהליך ל־Skill ב־Astria ובודקים אותו עם רפרנסים חדשים.';
const url = 'https://www.astria.ai/articles/he/create-reusable-astria-skill/';

export default function HebrewReusableSkillArticle() {
  return <Layout title={title} description={description}>
    <Head>
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content="https://www.astria.ai/articles/img/reusable-skills/skills-gallery-cover.png" />
      <script type="application/ld+json">{JSON.stringify({
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: title,
        description, url, mainEntityOfPage: url, inLanguage: 'he', datePublished: '2026-11-05',
        dateModified: '2026-11-15', author: {'@type': 'Organization', name: 'Astria'},
        image: 'https://www.astria.ai/articles/img/reusable-skills/skills-gallery-cover.png',
      })}</script>
    </Head>
    <main className={styles.article} dir="rtl" lang="he">
      <ArticleLanguages slug="create-reusable-astria-skill" language="he" />
      <article className="markdown">
        <header><h1>{title}</h1><p><time dateTime="2026-11-05">5 בנובמבר 2026</time> · צוות Astria</p></header>
        <MDXContent><Content /></MDXContent>
      </article>
    </main>
  </Layout>;
}
