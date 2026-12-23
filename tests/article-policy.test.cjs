const assert = require('node:assert/strict');
const {test} = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const {competitorDomains, externalListings, competitorAccounts} = require('../editorial-notes/competitor-link-sources.json');

const blogDir = path.resolve(__dirname, '..', 'blog');
const articles = fs.readdirSync(blogDir)
  .filter(name => name.endsWith('.md'))
  .map(name => ({name, body: fs.readFileSync(path.join(blogDir, name), 'utf8')}));

const comparisonCluster = new Set([
  'astria-plugin-vs-photoshop-generative-fill.md',
  'astria-vs-pablo-photoshop-plugin.md',
  'astria-vs-medicraft-nano-banana-generative-fill.md',
  'astria-vs-eti-image-photoshop-plugin.md',
  'astria-vs-creator-max-photoshop-plugin.md',
  'best-nano-banana-photoshop-plugins.md',
]);

test('public article sources and components keep competitor URLs in editorial notes', () => {
  const violations = [];
  const siteRoot = path.resolve(blogDir, '..');
  for (const dir of ['blog', 'src/content', 'src/components', 'src/pages']) {
    const root = path.join(siteRoot, dir);
    for (const file of fs.readdirSync(root, {recursive: true})) {
      if (!/\.(mdx?|[jt]sx?|json)$/.test(file)) continue;
      const source = fs.readFileSync(path.join(root, file), 'utf8');
      for (const [raw] of source.matchAll(/(?:https?:)?\/\/[\w.-]+\.[a-z]{2,}(?::\d+)?(?:[/?#][^\s<>"'`)}\]]*)?/gi)) {
        const url = new URL(raw, 'https://www.astria.ai');
        const competitor = competitorDomains.some(domain =>
          url.hostname === domain || url.hostname.endsWith('.' + domain));
        const listing = (url.origin + url.pathname).replace(/\/$/, '');
        const profile = (url.hostname.replace(/^(?:www\.|mobile\.)/, '').replace(/^twitter\.com$/, 'x.com') + url.pathname + '/').toLowerCase();
        const account = competitorAccounts.some(item => profile.startsWith(item.toLowerCase() + '/'));
        if (competitor || account || externalListings.some(item => item.replace(/\/$/, '') === listing)) {
          violations.push(dir + '/' + file + ': ' + raw);
        }
      }
    }
  }
  assert.deepEqual(violations, []);
});

// Market surveys of what third-party studios charge for creative work may cite
// typical price ranges. The pricing rule covers Astria's own rates.
const marketPriceSurveys = new Set([
  'ai-fashion-photography-cost.md',
]);

test('articles do not publish fixed prices, credit allowances, or promotional generation amounts', () => {
  const forbidden = [
    /(?:US)?[$€£]\s?\d/,
    /\b(?:USD|EUR|GBP)\s*\d/i,
    /\b\d[\d,.]*\s+(?:dollars?|euros?|pounds?)\b/i,
    /\b\d[\d,.]*\s+(?:generative\s+)?credits?\b/i,
    /\b\d[\d,.]*\s+free generations?\b/i,
  ];
  const violations = [];

  for (const article of articles.filter(({name}) => !marketPriceSurveys.has(name))) {
    for (const pattern of forbidden) {
      if (pattern.test(article.body)) violations.push(`${article.name}: ${pattern}`);
    }
  }

  assert.deepEqual(violations, []);
});

test('Photoshop comparison search titles stay concise', () => {
  const violations = [];
  for (const article of articles.filter(({name}) => comparisonCluster.has(name))) {
    const title = article.body.match(/^title:\s*["']?([^\n"']+)/m)?.[1]?.trim();
    if (!title || title.length > 65) violations.push(`${article.name}: ${title?.length ?? 0}`);
  }
  assert.deepEqual(violations, []);
});
