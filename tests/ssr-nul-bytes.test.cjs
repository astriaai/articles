const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const {PassThrough} = require('node:stream');
const {text} = require('node:stream/consumers');

const {patchReactDomServer} = require('../plugins/react-ssr-utf8-fix/loader');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const reactDomCjs = path.dirname(require.resolve('react-dom/package.json')) + '/cjs';

// Compile a react-dom server file (optionally patched) as a module next to the original,
// so its own require('react') resolves as it does in the real build.
function loadRenderer(file, patch) {
  const filename = path.join(reactDomCjs, file);
  let source = fs.readFileSync(filename, 'utf8');
  if (patch) source = patchReactDomServer(source, filename);
  const mod = new Module(filename, module);
  mod.filename = filename;
  mod.paths = Module._nodeModulePaths(reactDomCjs);
  mod._compile(source, filename);
  return mod.exports;
}

// Many short Hebrew/em-dash strings (React only buffers strings under ~682 chars), so some
// multi-byte character lands on the edge of one of React's 2048-byte stream views.
function render(server) {
  const React = require('react');
  const children = [];
  for (let i = 0; i < 400; i += 1) {
    children.push(React.createElement('p', {key: i}, 'x'.repeat(i % 7) + ' צילום אופנה — מותגי איקומרס'));
  }
  return new Promise((resolve, reject) => {
    const out = new PassThrough();
    const {pipe} = server.renderToPipeableStream(React.createElement('div', null, children), {
      onError: reject,
      onAllReady() {
        pipe(out);
        text(out).then(resolve, reject);
      },
    });
  });
}

for (const file of ['react-dom-server.node.production.min.js', 'react-dom-server.node.development.js']) {
  test(`unpatched ${file} reproduces the NUL-byte bug`, async () => {
    const html = await render(loadRenderer(file, false));
    assert.ok(html.includes('\u0000'), 'expected the React 18 bug to reproduce; if React was upgraded, remove plugins/react-ssr-utf8-fix');
  });

  test(`react-ssr-utf8-fix stops ${file} writing NUL bytes`, async () => {
    const html = await render(loadRenderer(file, true));
    assert.equal(html.includes('\u0000'), false);
  });
}

function htmlFiles(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(p);
    return e.name.endsWith('.html') ? [p] : [];
  });
}

test('built HTML contains no NUL bytes', {skip: !fs.existsSync(buildDir) && 'no build/ directory'}, () => {
  const offenders = htmlFiles(buildDir)
    .map((file) => [path.relative(root, file), fs.readFileSync(file).filter((b) => b === 0).length])
    .filter(([, count]) => count > 0)
    .map(([file, count]) => `${file} (${count})`);
  assert.deepEqual(offenders, [], `NUL bytes in built HTML:\n${offenders.join('\n')}`);
});
