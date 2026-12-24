import React from 'react';
import Head from '@docusaurus/Head';
import clsx from 'clsx';
import {HtmlClassNameProvider, ThemeClassNames} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import MDXContent from '@theme/MDXContent';
import ArticleLanguages from '@site/src/components/ArticleLanguages';
import Content from '@site/src/content/he/astria-vs-higgsfield-magnific.mdx';
import styles from '@site/src/pages/he/product-page-lookbook-agent.module.css';

const title = 'במה Astria שונה מ־Higgsfield ומ־Magnific?';
const description = 'Astria מול Higgsfield ו־Magnific: הן יוצרות תמונות וסרטונים, Astria יוצרת לכם את הקטלוג. משווים סוכנים, סקילים, עבודת צוות, חיבור לחנות ועבודה בכמויות.';
const url = 'https://www.astria.ai/articles/he/astria-vs-higgsfield-magnific/';
const cover = 'https://www.astria.ai/articles/img/covers/astria-vs-higgsfield-magnific.webp';

export default function HebrewHiggsfieldMagnificArticle() {
  return <HtmlClassNameProvider className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogPostPage)}>
    <BlogLayout title={title} description={description}>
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
        datePublished: '2026-12-23',
        dateModified: '2026-12-24',
        author: {'@type': 'Organization', name: 'Astria'},
        image: cover,
      })}</script>
    </Head>
    <article className={styles.translatedPost} dir="rtl" lang="he">
      <header><h1>{title}</h1><p><time dateTime="2026-12-23">23 בדצמבר 2026</time> · צוות Astria</p></header>
      <div className="markdown">
        <ArticleLanguages slug="astria-vs-higgsfield-magnific" language="he" />
        <MDXContent><Content /></MDXContent>
      </div>
    </article>
    </BlogLayout>
  </HtmlClassNameProvider>;
}
