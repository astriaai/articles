const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'li_fat_id', 'msclkid', 'twclid'];
const ORIGIN = 'https://www.astria.ai';

function landingAttribution(href) {
  const params = new URL(href).searchParams;
  return new URLSearchParams(KEYS.filter(key => params.has(key) && params.get(key).length <= 500).map(key => [key, params.get(key)]));
}

function landingUtms(href) {
  // Keep each original query pair, including repeated keys and its encoding.
  return new URL(href).search.slice(1).split('&').filter(part => {
    const key = new URLSearchParams(part).keys().next().value;
    return /^utm_[a-z0-9_]+$/i.test(key);
  }).join('&');
}

function attributedLink(href, location, attribution, {campaign, utms = ''} = {}) {
  const url = new URL(href, location);
  if (!['www.astria.ai', 'astria.ai'].includes(url.hostname) || url.protocol !== 'https:') return href;
  if (url.pathname.startsWith('/articles') || KEYS.some(key => url.searchParams.has(key))) return href;
  if (campaign && utms) {
    const clickIds = new URLSearchParams([...attribution].filter(([key]) => !key.startsWith('utm_')));
    url.search = [url.search.slice(1), utms, clickIds.toString()].filter(Boolean).join('&');
    return url.href;
  }
  if (campaign && !attribution.size) {
    url.searchParams.set('utm_source', 'astria_articles');
    url.searchParams.set('utm_medium', 'internal');
    url.searchParams.set('utm_campaign', campaign);
    url.searchParams.set('utm_content', 'sidebar_cta');
    return url.href;
  }
  attribution.forEach((value, key) => url.searchParams.set(key, value));
  return url.href;
}

function createAttribution(win) {
  let landing = new URLSearchParams();
  let utms = '';
  let pixelStarted = false;
  const originals = new WeakMap();
  const doc = win.document;
  function readLanding() {
    const incoming = landingAttribution(win.location.href);
    const incomingUtms = landingUtms(win.location.href);
    if (incoming.size || incomingUtms) {
      landing = incoming;
      utms = incomingUtms;
    }
  }
  function decorate(anchor) {
    if (!anchor || anchor.hasAttribute('download') || win.location.origin !== ORIGIN) return;
    const previous = originals.get(anchor);
    const current = anchor.href;
    const href = previous?.decorated === current ? previous.href : current;
    const decorated = attributedLink(href, win.location.href, landing, {
      campaign: anchor.dataset?.sidebarUtmCampaign, utms,
    });
    originals.set(anchor, {href, decorated});
    if (decorated !== current) anchor.href = decorated;
  }
  async function capture() {
    if (win.location.origin !== ORIGIN) return;
    readLanding();
    doc.querySelectorAll('a[href]').forEach(decorate);
    try {
      const response = await win.fetch(`/marketing/attribution?${landing}`, {credentials: 'same-origin', cache: 'no-store'});
      if (!response.ok) return;
      const config = await response.json();
      if (!config.advertising_allowed || !config.x_pixel_id || pixelStarted || win.navigator.globalPrivacyControl || win.navigator.doNotTrack === '1') return;
      pixelStarted = true;
      win.twq = win.twq || function() { win.twq.exe ? win.twq.exe.apply(win.twq, arguments) : win.twq.queue.push(arguments); };
      win.twq.version = '1.1';
      win.twq.queue = win.twq.queue || [];
      const script = doc.createElement('script');
      script.async = true;
      script.src = 'https://static.ads-twitter.com/uwt.js';
      doc.head.appendChild(script);
      win.twq('config', config.x_pixel_id);
    } catch { /* A blocked analytics request must not block article navigation. */ }
  }
  // Capture-phase decoration also covers links rendered after route completion,
  // keyboard navigation, modifier clicks and opening in a new tab.
  ['pointerdown', 'focusin', 'click', 'auxclick'].forEach(type => doc.addEventListener(type, event => {
    if (win.location.origin !== ORIGIN) return;
    readLanding();
    decorate(event.target?.closest?.('a[href]'));
  }, true));
  doc.addEventListener('astria:consent-changed', capture);
  return {capture};
}

module.exports = {landingAttribution, attributedLink, createAttribution};
