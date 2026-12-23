import React, {useEffect} from 'react';
import Head from '@docusaurus/Head';
import translations from '@site/article-locales.json';

const labels = {
  en: {name: 'English', navigation: 'Article language'},
  he: {name: 'עברית', navigation: 'שפת המאמר'},
  es: {name: 'Español', navigation: 'Idioma del artículo'},
};

type Language = keyof typeof labels;

export default function ArticleLanguages({slug, language = 'en'}: {
  slug: keyof typeof translations;
  language?: Language;
}) {
  const englishPath = `/articles/${slug}/`;
  const paths: Record<string, string> = {en: englishPath, ...Object.fromEntries(
    Object.entries(translations[slug]).map(([locale, {path}]) => [locale, `/articles/${path}`]),
  )};
  const hebrewPath = paths.he;
  const locales = Object.keys(paths) as Language[];
  const site = 'https://www.astria.ai';

  useEffect(() => {
    // Docusaurus can enter an article without an HTTP navigation. Ask the same
    // edge handler used for a direct visit before applying its country default.
    if (language !== 'en' || new URLSearchParams(location.search).has('lang')) return;
    const controller = new AbortController();
    void fetch(location.href, {method: 'HEAD', cache: 'no-store', signal: controller.signal})
      .then(response => {
        const destination = new URL(response.url);
        if (response.ok && destination.origin === location.origin && destination.pathname === hebrewPath) {
          location.replace(destination.href);
        }
      }).catch(() => {});
    return () => controller.abort();
  }, [language, hebrewPath]);

  return <>
    <Head htmlAttributes={{lang: language, dir: language === 'he' ? 'rtl' : 'ltr'}}>
      <link rel="canonical" href={site + paths[language]} />
      {locales.map(locale => <link key={locale} rel="alternate" hrefLang={locale} href={site + paths[locale]} />)}
      <link rel="alternate" hrefLang="x-default" href={site + englishPath} />
    </Head>
    <nav aria-label={labels[language].navigation} dir="ltr" style={{display: 'flex', gap: '1rem', marginBlock: '1rem'}}>
      {locales.map(locale => <a key={locale} href={locale === 'en' ? `${englishPath}?lang=en` : paths[locale]}
        hrefLang={locale} lang={locale} aria-current={language === locale ? 'page' : undefined}>{labels[locale].name}</a>)}
    </nav>
  </>;
}
