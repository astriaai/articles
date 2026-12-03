// Webpack loader used by ./index.js. Exported `patchReactDomServer` is also used by the
// test suite against the installed react-dom files.
const PATCHES = [
  {
    // react-dom-server.node.development.js
    from: 'if (read < stringChunk.length) {\n    writeToDestination(destination, currentView);',
    to: 'if (read < stringChunk.length) {\n    writeToDestination(destination, currentView.subarray(0, writtenBytes));',
  },
  {
    // react-dom-server.node.production.min.js (k = currentView, l = writtenBytes)
    from: 'd<b.length&&(t(a,k),k=new Uint8Array(2048)',
    to: 'd<b.length&&(t(a,k.subarray(0,l)),k=new Uint8Array(2048)',
  },
];

function patchReactDomServer(source, file = 'react-dom server renderer') {
  const patch = PATCHES.find((p) => source.includes(p.from));
  if (!patch) {
    throw new Error(
      `[react-ssr-utf8-fix] expected React 18.3 writeStringChunk code not found in ${file}. ` +
        'If React was upgraded to 19+, the upstream fix is included: remove plugins/react-ssr-utf8-fix.',
    );
  }
  return source.replace(patch.from, patch.to);
}

module.exports = function reactSsrUtf8FixLoader(source) {
  return patchReactDomServer(source, this.resourcePath);
};
module.exports.patchReactDomServer = patchReactDomServer;
