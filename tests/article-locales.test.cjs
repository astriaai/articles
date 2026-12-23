const {test} = require('node:test');
const assert = require('node:assert/strict');
const localizedSitemapItems = require('../plugins/article-locales');
const translations = require('../article-locales.json');

test('translated sitemap entries have reciprocal links for each available language', async () => {
  const base = 'https://www.astria.ai/articles/';
  const groups = Object.entries(translations).map(([slug, locales]) => {
    const english = base + slug + '/';
    return [{lang: 'en', url: english}, ...Object.entries(locales).map(([lang, {path}]) => ({lang, url: base + path}))];
  });
  const pages = groups.flatMap(links => links.map(({url}) => ({url})));
  const items = await localizedSitemapItems({
    siteConfig: {url: 'https://www.astria.ai', baseUrl: '/articles/'},
    defaultCreateSitemapItems: async () => [{url: base}, ...pages],
  });
  assert.deepEqual(items[0], {url: base});
  for (const group of groups) {
    const links = [...group, {lang: 'x-default', url: group[0].url}];
    for (const {url} of group) assert.deepEqual(items.find(item => item.url === url).links, links);
  }
  assert.equal(items.length, 1 + pages.length);
});

test('building fails if a declared translation would link to a missing route', async () => {
  await assert.rejects(localizedSitemapItems({
    siteConfig: {url: 'https://www.astria.ai', baseUrl: '/articles/'},
    defaultCreateSitemapItems: async () => [],
  }), /Translated page missing/);
});
