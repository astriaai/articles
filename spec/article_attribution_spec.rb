require 'rspec/core'
require 'json'
require 'open3'

RSpec.describe 'Article campaign handoff' do
  def run_browser(body)
    source = File.expand_path('../src/analytics/attribution.js', __dir__)
    output, error, status = Open3.capture3('node', '-e', <<~JS, source)
      const {landingAttribution, attributedLink, createAttribution} = require(process.argv[1]);
      (async () => { #{body} })().catch(error => { console.error(error); process.exit(1); });
    JS
    expect(status.success?).to eq(true), error
    JSON.parse(output)
  end

  it 'carries the entire ad touch to product links without dropping the CTA query or fragment' do
    result = run_browser(<<~JS)
      const location = 'https://www.astria.ai/articles/lookbook/?utm_source=x&utm_medium=paid_social&utm_campaign=us&twclid=click&token=private';
      console.log(JSON.stringify(attributedLink('https://www.astria.ai/?agent=open#chat', location, landingAttribution(location))));
    JS
    expect(result).to eq('https://www.astria.ai/?agent=open&utm_source=x&utm_medium=paid_social&utm_campaign=us&twclid=click#chat')
  end

  it 'does not leak click IDs to external links, or mix them with an explicitly tagged campaign' do
    result = run_browser(<<~JS)
      const location = 'https://www.astria.ai/articles/lookbook/?utm_source=x&twclid=click';
      const tags = landingAttribution(location);
      console.log(JSON.stringify(['https://example.com/', 'https://www.astria.ai/?utm_source=email', 'https://www.astria.ai/articles/another/'].map(href => attributedLink(href, location, tags))));
    JS
    expect(result).to eq(['https://example.com/', 'https://www.astria.ai/?utm_source=email', 'https://www.astria.ai/articles/another/'])
  end

  it 'stores the touch server-side, retains it across article navigation and replaces it on a new campaign' do
    result = run_browser(<<~JS)
      const calls = [], scripts = [];
      const anchor = {href: 'https://www.astria.ai/?agent=open', hasAttribute() {return false;}};
      const win = {location: {origin: 'https://www.astria.ai', href: 'https://www.astria.ai/articles/a/?utm_source=x&twclid=click'}, navigator: {},
        document: {querySelectorAll() {return [anchor];}, addEventListener() {}, createElement() {return {};}, head: {appendChild(s) {scripts.push(s.src);}}},
        async fetch(url, opts) {calls.push({url, opts}); return {ok:true, async json() {return {advertising_allowed:false, x_pixel_id:'rj3jg'};}};}};
      const tracker = createAttribution(win);
      await tracker.capture();
      win.location.href = 'https://www.astria.ai/articles/b/';
      await tracker.capture();
      const carried = anchor.href;
      win.location.href = 'https://www.astria.ai/articles/b/?utm_source=email&utm_campaign=news';
      await tracker.capture();
      console.log(JSON.stringify({calls, scripts, carried, replaced: anchor.href}));
    JS
    expect(result.fetch('calls').first).to include('url' => '/marketing/attribution?utm_source=x&twclid=click', 'opts' => {'credentials'=>'same-origin', 'cache'=>'no-store'})
    expect(result.fetch('carried')).to include('utm_source=x', 'twclid=click')
    expect(result.fetch('replaced')).to include('utm_source=email', 'utm_campaign=news')
    expect(result.fetch('replaced')).not_to include('twclid')
    expect(result.fetch('scripts')).to be_empty
  end
end
