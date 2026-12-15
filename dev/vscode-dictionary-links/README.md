# Dictionary Links

A local VS Code extension for this repository.
Ctrl+click on a site URL such as `/dictionary/definitions/tangent-space` opens the source file `collections/_definitions/tangent_space.md`.
It also handles `/dictionary/examples/…` and `/dictionary/distinctions/…`, including a trailing `/` or `#fragment`.
Hovering over a link shows the file it opens.

## Why it is needed

VS Code's built-in Markdown extension resolves a link that starts with `/` from the workspace root, so it looks for `<repo>/dictionary/definitions/tangent-space(.md)`, which does not exist.
It has no setting to remap paths.

Jekyll builds each URL from the file name: lowercased, with every run of non-alphanumeric characters replaced by `-` (see the collection permalinks in `_config.yml`).
The extension indexes the files in `collections/_definitions`, `_examples`, and `_distinctions` by that URL name and links each matching URL to its file.
The index is rebuilt when a file is added or removed.

When two providers return links for the same text, VS Code keeps the link from the higher-ranked provider.
The extension registers with the selector `{ scheme: 'file' }`, which gets the top score, the same as the Markdown extension's selector; on a tie, VS Code ranks non-built-in extensions above built-in ones, so this extension's link wins.
A `'*'` selector would rank lower, and the Markdown extension's broken link would win.

## Files

- `links.js`: URL-to-file logic (`slugify`, `buildIndex`, `findLinks`), free of the `vscode` module.
- `extension.js`: registers the link provider and the file watcher.
- `links.test.js`: unit tests, including `extension.js` loaded with a stub `vscode` module.
  Run with `npm run test:vscode-links`; `npm test` runs them too.

## Install or update

After changing the extension, bump `version` in `package.json`, then run:

```bash
cd dev/vscode-dictionary-links
npx --yes @vscode/vsce package --skip-license -o /tmp/dictionary-links.vsix
code --install-extension /tmp/dictionary-links.vsix --force
```

Then run "Developer: Reload Window".
