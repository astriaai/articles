// React 18.3.1's Node stream renderer (react-dom/server, renderToPipeableStream)
// buffers output in 2048-byte views. When a multi-byte UTF-8 character does not fit at
// the end of a view, `writeStringChunk` flushes the *whole* view — including the unused
// zero-filled tail — instead of `currentView.subarray(0, writtenBytes)`. Every such
// boundary leaves one or two U+0000 bytes in the static HTML (Hebrew text, em dashes,
// zero-width spaces). Browsers mostly hide them and hydration repaints clean text, but
// crawlers and no-JS readers get the corrupted server HTML.
//
// React 19 fixed this upstream. Until the site moves to React 19, this plugin patches the
// one faulty flush while webpack bundles the SSR renderer. It throws if the expected code
// is missing, so a React upgrade cannot silently drop the fix; remove the plugin then.
const path = require('path');

module.exports = function reactSsrUtf8Fix() {
  return {
    name: 'react-ssr-utf8-fix',
    configureWebpack(_config, isServer) {
      if (!isServer) return {};
      return {
        module: {
          rules: [
            {
              test: /react-dom[\\/]cjs[\\/]react-dom-server\.node\.(production\.min|development)\.js$/,
              enforce: 'pre',
              use: [{loader: path.join(__dirname, 'loader.js')}],
            },
          ],
        },
      };
    },
  };
};
