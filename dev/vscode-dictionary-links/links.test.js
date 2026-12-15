// Run with: npm run test:vscode-links (also part of npm test).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { slugify, buildIndex, findLinks } = require('./links');

const REPO_ROOT = path.resolve(__dirname, '..', '..');

test('slugify matches Jekyll URL names', () => {
  assert.equal(slugify('velocity'), 'velocity');
  assert.equal(slugify('tangent_space'), 'tangent-space');
  assert.equal(slugify('Holder_continuous'), 'holder-continuous');
  assert.equal(slugify('class_K_infinity'), 'class-k-infinity');
  assert.equal(slugify('a__b'), 'a-b');
});

function makeTempRepo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'dictionary-links-'));
  const files = {
    definitions: ['tangent_space.md', 'Holder_continuous.md', 'notes.txt'],
    examples: ['x_sq_on_reals.md'],
  };
  for (const [collection, names] of Object.entries(files)) {
    const dir = path.join(root, 'collections', '_' + collection);
    fs.mkdirSync(dir, { recursive: true });
    for (const name of names) fs.writeFileSync(path.join(dir, name), '');
  }
  return root;
}

test('buildIndex maps URL names to .md files and skips missing collections', () => {
  const root = makeTempRepo();
  const index = buildIndex(root);
  assert.deepEqual([...index.keys()].sort(), [
    'definitions/holder-continuous',
    'definitions/tangent-space',
    'examples/x-sq-on-reals',
  ]);
  assert.equal(index.get('definitions/tangent-space'),
    path.join(root, 'collections', '_definitions', 'tangent_space.md'));
});

test('findLinks returns ranges and files for existing pages only', () => {
  const index = buildIndex(makeTempRepo());
  const text = 'A [space](/dictionary/definitions/tangent-space) and [gone](/dictionary/definitions/missing).';
  const links = findLinks(text, index);
  assert.equal(links.length, 1);
  assert.equal(text.slice(links[0].start, links[0].end), '/dictionary/definitions/tangent-space');
  assert.match(links[0].file, /_definitions[\\/]tangent_space\.md$/);
});

test('findLinks includes a trailing slash and fragment, and ignores letter case', () => {
  const index = buildIndex(makeTempRepo());
  const text = '/dictionary/examples/x-sq-on-reals/#why and /dictionary/definitions/Holder-Continuous';
  const links = findLinks(text, index);
  assert.deepEqual(links.map(l => text.slice(l.start, l.end)), [
    '/dictionary/examples/x-sq-on-reals/#why',
    '/dictionary/definitions/Holder-Continuous',
  ]);
});

test('findLinks ignores other site URLs', () => {
  const index = buildIndex(makeTempRepo());
  assert.deepEqual(findLinks('/dictionary/distinctions/ and /latex-macros/tangent-space', index), []);
});

test('real repository links resolve', () => {
  const index = buildIndex(REPO_ROOT);
  const text = '/dictionary/definitions/velocity /dictionary/definitions/tangent-space /dictionary/definitions/holder-continuous';
  assert.equal(findLinks(text, index).length, 3);
});

// Loads extension.js with a stub of the vscode module and returns what it registered.
function activateWithStub(root) {
  const Module = require('module');
  const registered = [];
  const stub = {
    workspace: {
      workspaceFolders: [{ uri: { fsPath: root } }],
      createFileSystemWatcher: () => ({ onDidCreate() {}, onDidDelete() {}, dispose() {} }),
    },
    RelativePattern: class {},
    Range: class { constructor(start, end) { this.start = start; this.end = end; } },
    DocumentLink: class { constructor(range, target) { this.range = range; this.target = target; } },
    Uri: { file: fsPath => ({ fsPath }) },
    languages: {
      registerDocumentLinkProvider: (selector, provider) => {
        registered.push({ selector, provider });
        return { dispose() {} };
      },
    },
  };
  const originalLoad = Module._load;
  Module._load = function (request, ...rest) {
    return request === 'vscode' ? stub : originalLoad.call(this, request, ...rest);
  };
  try {
    delete require.cache[require.resolve('./extension')];
    require('./extension').activate({ subscriptions: [] });
  } finally {
    Module._load = originalLoad;
  }
  return registered;
}

test('extension registers a top-ranked provider that links to the source file', () => {
  const root = makeTempRepo();
  const registered = activateWithStub(root);
  assert.equal(registered.length, 1);
  // A '*' selector ranks below the Markdown extension, whose broken link then wins.
  assert.deepEqual(registered[0].selector, { scheme: 'file' });
  const text = 'See /dictionary/definitions/tangent-space.';
  const document = { getText: () => text, positionAt: offset => offset };
  const [link] = registered[0].provider.provideDocumentLinks(document);
  assert.equal(link.range.start, 4);
  assert.equal(link.range.end, 4 + '/dictionary/definitions/tangent-space'.length);
  assert.equal(link.target.fsPath, path.join(root, 'collections', '_definitions', 'tangent_space.md'));
});
