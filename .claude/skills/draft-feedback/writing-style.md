# Writing style: what the reader reads

Test: a rule belongs here if following it changes what the reader sees on the rendered page.
Source-only rules are in `code-style.md`.

Each line: **rule name**: what to check (source).
`mem:` = `~/.claude/projects/-home-pwintz-code-pwintz-github-io/memory/<name>.md`; `README` = `collections/README.md`; `Definitions Style Guide` = `collections/_pages/definitions_style_guide.md`; `Examples Style Guide` = `collections/_pages/examples_style_guide.md`; `tips:` = `collections/_writing-tips/<name>.md`.

## Definition sentences
- **Name the term**: each level's text is a complete sentence that names the term in italics (Definitions Style Guide "Each level names the term").
- **Context first only for terms of something**: set up the object first only when the term is a property/part/quantity of it; define new kinds of objects directly; set up one object, not a class (mem: definitions-context-first; Definitions Style Guide "Set up the object first …").
- **Such that**: constraining conditions attach with "such that", not "with" (mem: such-that-not-with; tips: so-that-vs-such-that).
- **Positive definitions**: define X positively, not as "not Y", unless "not Y" is the standard definition (mem: no-negation-definitions).
- **Name objects, not pronouns**: repeat $A$ instead of "it" (mem: name-objects-not-pronouns).
- **Display defining equations**: the defining equation goes in a `$$` display, even if short (mem: display-defining-equations).
- **Basic terms first**: order terms basic → advanced in titles, lists, and verdicts (mem: basic-terms-first).
- **Definition vs. properties vs. examples**: level text holds only the definition and reading remarks; instances go in example files (Definitions Style Guide "A level holds only the definition"; see the levels document for the low-level exception).
- **Title Case**: definition and distinction titles in Title Case; example titles in sentence case (mem: title-case-page-titles).
- **Qualified names**: a word shared by several terms gets qualified titles (mem: qualify-ambiguous-page-names).
- **Note subheadings**: notes with several sections get `###` subheadings (mem: note-subheadings).

## Wording
- **Writing tips**: no "any", no "respectively", if-then, repeat yourself, don't start a sentence with math (outside the dictionary's math-first definitions), m-dash, precise references (mem: writing-tips-style; tips: all files).
- **No time words for math truths**: "every"/"no", not "always"/"never", unless time is the subject (mem: no-time-words-for-math-truths).
- **No "all but finitely many"**: name the finite exception set (mem: avoid-all-but-finitely-many).
- **Range vs. image**: "range" for the outputs of the whole domain; "image" only for f(A) of a set (mem: range-vs-image-convention).
- **The user's recurring edits** (mem: user-wording-edits): no "that is" restatements; complete noun phrases ("free variable", not "free"); split long sentences at ", and"; "which is" instead of an appositive after a comma; give verbs their objects; give each object's purpose, not only its type; no "not every"; no hedged values; state existence before naming ("for every … there is … such that"); after saying what something is not, say what it depends on.

## Math as the reader sees it
- **No inline \frac**: inline uses a/b (except 1/2 and derivatives); complicated fractions go in a display (mem: no-inline-frac; tips: formatting-fractions).
- **No dots for number products**: 3(−2), not 3 · (−2) (mem: no-dots-for-number-products).
- **Parenthesize nested operators**: $\dim(\ker A)$ (mem: parenthesize-nested-operators).
- **\dot only for dynamics**: otherwise x'(t) or dx/dt (mem: no-dot-notation-outside-dynamics).
- **Column vectors in matrix products**: A·x with bmatrix columns, not tuples (mem: array-notation-for-matrix-products).
- **Matrices in titles**: inline $[4, 2; 2, 3]$ in titles; full matrix in `detail` (mem: double-dollar-for-matrices-in-markdown).
- **Don't reuse symbols**; **best notation is no notation** (tips: dont-reuse-symbols, best-notation-is-no-notation).

## Levels
- **Level criteria**: each level's text fits its reader as described in `collections/LEVELS.md` (the **Level** label in the review).
- **Levels agree**: a higher level may be more rigorous or general, never contradictory (Definitions Style Guide "Levels of one definition agree").
- **No vague levels**: leave out a lower level that can only be stated vaguely (Definitions Style Guide "Leave out a level that would be vague"; mem: leave-out-vague-levels).
- **No duplicate levels**: two levels never have identical text; drop a level rather than pad or blur it (mem: user-wording-edits).
- **Inline examples only at low levels** (mem: examples-only-at-low-levels).

## Examples and distinctions
- **Self-contained titles and whys**: titles carry all information; each why names the example in its first sentence (in example files, its kind is enough: "The sequence is bounded", without repeating the formula); summaries open with a context sentence (mem: self-contained-example-whys; Examples Style Guide "Each example stands on its own", "Open a verdict with the example's name").
- **One term per why**: each why explains only its own term, and actually gives a reason (mem: one-term-per-why).
- **is + values**: an instance of a term that also has a value lists the term in both (mem: is-and-values-both).
- **Non-examples**: `is_not` only when the example could be mistaken for an instance (Examples Style Guide "List a non-example only when …").
- **Link examples, not details**: properties/notes/whys say "For example, see [title](/dictionary/examples/…)" instead of spelling out an instance (mem: link-examples-not-details).
- **Where a why goes**: about one term → example file; about the contrast → distinction (Examples Style Guide "Explain one term in the example file").

## Figures (only when the draft has a figure)
- **Alt text**: says what is shown and what can change, not colors/shapes (mem: alt-text-describes-content).
- **Captions only label** (mem: captions-label-only); nothing below a figure but the caption (mem: one-text-block-below-figures).
- **Color words**: "orange" = #D55E00, "red" = dark red; labels name the set drawn in their color (mem: color-words-orange-yellow, red-means-dark-red, figure-colors-order).
- **Constraints**: drawn objects satisfy the definition's conditions or flag the violation (mem: figures-respect-constraints).
