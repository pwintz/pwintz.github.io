// Makes site URLs like /dictionary/definitions/tangent-space clickable in VS Code,
// opening the source file collections/_definitions/tangent_space.md.
// The URL-to-file logic is in links.js.
const vscode = require('vscode');
const path = require('path');
const fs = require('fs');
const { buildIndex, findLinks } = require('./links');

function activate(context) {
  const folder = (vscode.workspace.workspaceFolders || []).find(f =>
    fs.existsSync(path.join(f.uri.fsPath, 'collections', '_definitions')));
  if (!folder) return;
  const root = folder.uri.fsPath;
  let index = buildIndex(root);

  // Rebuild the index when dictionary files are added, removed, or renamed.
  const watcher = vscode.workspace.createFileSystemWatcher(
    new vscode.RelativePattern(folder, 'collections/{_definitions,_examples,_distinctions}/*.md'));
  const rebuild = () => { index = buildIndex(root); };
  watcher.onDidCreate(rebuild);
  watcher.onDidDelete(rebuild);
  context.subscriptions.push(watcher);

  const provider = {
    provideDocumentLinks(document) {
      return findLinks(document.getText(), index).map(({ start, end, file }) => {
        const range = new vscode.Range(document.positionAt(start), document.positionAt(end));
        const link = new vscode.DocumentLink(range, vscode.Uri.file(file));
        link.tooltip = 'Open ' + path.relative(root, file);
        return link;
      });
    },
  };
  // When two providers return overlapping links, VS Code keeps the link from the
  // higher-ranked provider. A { scheme: 'file' } selector gets the top score (10), the same as
  // the Markdown extension's selector, and VS Code ranks non-built-in providers above
  // built-in ones on ties, so this link replaces the Markdown extension's broken one
  // (which resolves the URL from the workspace root and finds nothing).
  context.subscriptions.push(
    vscode.languages.registerDocumentLinkProvider({ scheme: 'file' }, provider));
}

module.exports = { activate, deactivate() {} };
