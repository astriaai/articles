import React from 'react';
import Head from '@docusaurus/Head';
import clsx from 'clsx';
import {HtmlClassNameProvider, ThemeClassNames} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import MDXContent from '@theme/MDXContent';
import ArticleLanguages from '@site/src/components/ArticleLanguages';
import Content from '@site/src/content/he/ai-fashion-photography-cost.mdx';
import styles from '@site/src/pages/he/product-page-lookbook-agent.module.css';

const title = 'כמה עולה צילום אופנה ב־AI? מדריך תמחור למותגי איקומרס';
const description = 'איך סטודיואים מתמחרים צילומי דוגמנים ב־AI: תבניות, אווטארים ומחיר ללוק, עם דוגמה מספרית והשוואה לצילום מסורתי.';
const url = 'https://www.astria.ai/articles/he/ai-fashion-photography-cost/';
const cover = 'https://www.astria.ai/articles/img/covers/ai-fashion-photography-cost.webp';

export default function HebrewAiFashionPhotographyCostArticle() {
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
        datePublished: '2026-12-03',
        dateModified: '2026-12-03',
        author: {'@type': 'Organization', name: 'Astria'},
        image: cover,
      })}</script>
    </Head>
    <article className={styles.translatedPost} dir="rtl" lang="he">
      <header><h1>{title}</h1><p><time dateTime="2026-12-03">3 בדצמבר 2026</time> · צוות Astria</p></header>
      <div className="markdown">
        <ArticleLanguages slug="ai-fashion-photography-cost" language="he" />
        <MDXContent><Content /></MDXContent>
      </div>
    </article>
    </BlogLayout>
  </HtmlClassNameProvider>;
}
