# Code style: how the source is written

Test: a rule belongs here if following it changes only the source, not what the reader sees on the rendered page.
Otherwise it belongs in `writing-style.md`.

Each line: **rule name**: what to check (source).
`mem:` = `~/.claude/projects/-home-pwintz-code-pwintz-github-io/memory/<name>.md`; `README` = `collections/README.md`.

## YAML and structure
- **Literal blocks**: list items and multi-line text are `- |-` / `text: |-`, never `>-` (mem: properties-use-literal-block).
- **Unpublished new pages**: new files have `published: false` (mem: new-pages-unpublished).
- **Plain-text term**: `term` does not start with `$...$`; the math form goes in `synonyms` (README "Plain-text term").
- **is-lists**: `is`/`is_not` with 2+ items are bracketed, one item per line (mem: is-lists-one-per-line).
- **No Notes heading**: a definition body starts with the notes, with no "## Notes" heading (mem: no-notes-heading-in-definitions).
- **Antonyms both ways**: an `antonyms` pair is listed on both pages (README "Antonyms").
- **Large objects in detail**: a full matrix or long statement goes in an example's `detail` (`|-` block), not in `title` or `description` (mem: double-dollar-for-matrices-in-markdown).
- **YAML quoting**: titles containing `\invs` or other backslashes use single quotes (mem: invs-for-inverses).

## Source layout
- **One sentence per line**: break lines only between sentences, or around a long equation (mem: one-sentence-per-line).

## TeX source
- **Notation macros**: \range{T}, \nullspace{A}, A\trans, \vect{v}, \reals, \dx, \diff{u}, …; literal TeX only when the text discusses a notation (mem: notation-macros).
- **\setdef**: sets use \setdef{...}, never \{ \} (mem: setdef-for-sets).
- **\invs**: f\invs, never f^{-1} (mem: invs-for-inverses).
- **\ip**: inner products use \ip{x}{y}; `x \cdot y` only for the dot product (mem: ip-not-dot-product).
- **\ast**: no `*` in math, because kramdown turns `*…*` into emphasis (mem: no-asterisks-in-math).
- **$$ for \\**: math containing `\\` (matrices, cases) uses `$$…$$` (mem: double-dollar-for-matrices-in-markdown).
- **No \color in page text**: \color only inside figures and their boxes (mem: no-color-in-definition-text).
- **Plain TeX on dictionary pages**: no `\_` escapes in inline math on /dictionary/ pages (mem: dictionary-inline-math).
- **Italic term with math**: `*term*` instead of `_term_` when the term contains math (Definitions Style Guide "Each level names the term").

## Links
- **Link format**: `[term](/dictionary/definitions/<slug>)`, slug = file name lowercased with `_` → `-` (Definitions Style Guide "Link the first mention of other terms").
- **Link script**: run `python3 scripts/link_dictionary_terms.py FILE…` on new pages, then drop wrong-sense links (mem: run-link-script-on-new-pages).
