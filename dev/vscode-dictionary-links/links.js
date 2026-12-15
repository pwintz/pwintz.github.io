// Pure logic for the Dictionary Links extension, kept free of the vscode module so that
// links.test.js can run it with plain Node.
//
// Jekyll builds each dictionary URL from the file name: lowercased, with every run of
// non-alphanumeric characters replaced by "-" (see the collection permalinks in _config.yml).
// So /dictionary/definitions/tangent-space comes from collections/_definitions/tangent_space.md.
const path = require('path');
const fs = require('fs');

const COLLECTIONS = ['definitions', 'examples', 'distinctions'];

/** The URL name Jekyll gives a file with base name `name` (no extension). */
function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Map from "collection/slug" to the absolute path of each dictionary file under `root`. */
function buildIndex(root) {
  const index = new Map();
  for (const collection of COLLECTIONS) {
    const dir = path.join(root, 'collections', '_' + collection);
    let files = [];
    try { files = fs.readdirSync(dir); } catch { continue; }
    for (const file of files) {
      if (!file.endsWith('.md')) continue;
      index.set(collection + '/' + slugify(file.slice(0, -3)), path.join(dir, file));
    }
  }
  return index;
}

/**
 * Finds dictionary URLs in `text` whose page exists in `index`.
 * Returns { start, end, file } for each, with start/end as offsets into `text`.
 * The match covers an optional trailing "/" and "#fragment".
 */
function findLinks(text, index) {
  const re = /\/dictionary\/(definitions|examples|distinctions)\/([A-Za-z0-9_-]+)\/?(#[A-Za-z0-9_-]*)?/g;
  const links = [];
  let match;
  while ((match = re.exec(text))) {
    const file = index.get(match[1] + '/' + match[2].toLowerCase());
    if (file) links.push({ start: match.index, end: match.index + match[0].length, file });
  }
  return links;
}

module.exports = { slugify, buildIndex, findLinks };
