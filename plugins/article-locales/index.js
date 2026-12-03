const translations = require('../../article-locales.json');

module.exports = async function localizedSitemapItems({siteConfig, defaultCreateSitemapItems, ...rest}) {
  const items = await defaultCreateSitemapItems({siteConfig, ...rest});
  const base = `${siteConfig.url}${siteConfig.baseUrl}`.replace(/\/$/, '');
  for (const [slug, languages] of Object.entries(translations)) {
    const english = `${base}/${slug}/`;
    const urls = {en: english, ...Object.fromEntries(Object.entries(languages).map(([language, {path}]) => [language, `${base}/${path}`]))};
    const links = Object.entries({...urls, 'x-default': english}).map(([lang, url]) => ({lang, url}));
    for (const url of Object.values(urls)) {
      const item = items.find(item => item.url === url);
      if (!item) throw new Error(`Translated page missing from sitemap: ${url}`);
      item.links = links;
    }
  }
  return items;
};
