# To do

## Maintenance
- Sort and update the to do list.

## Unsorted
- Allow for multiple definitions of a term at the same education leve.


## Dictionary figures

- [ ] Sweep the existing figure captions: give each figure an instruction box on the canvas (like the "Drag a, b, c, and d" box on [Disjoint Union](collections/_definitions/disjoint_union.md), drawn with `showInstruction(env, …)` from `assets/ts/src/figures/widget.ts`), then remove its caption.
  About 140 captions in `collections/_definitions`, `_examples`, and `_distinctions` contain drag or usage instructions, and most of their figures have no instruction on the canvas yet, so add the box before removing the caption.
  Figures should explain themselves without captions.
  An instruction box over the canvas can cover the drawing: reserve room for it, as `disjoint_union.ts` does (it measures the box and starts the drawing below it).
- [ ] Decide whether labels should keep their side in every figure.
  `disjoint_union.ts` keeps each element's label on the side it was on while it is dragged (it remembers the anchor index that `Scene.labelAway` returns and lists that anchor first next frame), so labels don't jump from one side of a point to the other.
  This could move into `Scene.placeLabel` in `assets/ts/src/common/scene3d.ts` for every figure: on a tie in cost, prefer the anchor used last frame (keyed by the label's TeX and its order in the frame).
  Only placement among equally good anchors would change.
  Not started; waiting for a decision.
- [ ] Disjoint Union figure at phone width (about 420 px): the labels "A = {a, b}" and "B = {b, c}" nearly touch.
  The label-shift code is in `disjoint_union.ts` under "Labels of the sets" (`labelWidth`, `bShift`); the width estimates may be too small at that size.
- [ ] Check the figure labels after big figure changes: serve the site (`bundle exec jekyll serve`) and run `npm run check:figure-labels` (optionally with part of a page name).
  It drags across every figure in headless Chrome and checks that each label stays where its figure placed it.
  It passed on all 268 figures on 2026-12-15.
  It is not part of `npm test` or CI, because it needs a built and served site.

## Distinction pages

- [ ] Finish checking the sticky level switcher (`.level-switcher` in `_sass/minimal-mistakes/_distinctions.scss`).
  Checked: desktop width, scrolled to the examples.
  Not yet checked: phone width (the switcher wraps onto two lines, and `scroll-margin-top: 4em` on headings and examples may then be too small), and whether the site's masthead ever covers it.
- [ ] Keep the reading position when a definition's own level buttons change its length.
  Clicking the page-wide level switcher keeps the content below the switcher in place (`keepInPlace` in `assets/ts/src/definition_levels.ts`), but the level badges in each definition's header (`[data-show-level]`, which preview on hover and set on click) don't use it yet.
  Checked in headless Chrome only, not in Safari (which has no native scroll anchoring).

### Pages to add:
1. Stationary processes vs. Martingales
2. Nyquist contour vs. Nyquist plot.

## Dictionary text

- [ ] Review the 18 backgrounds that Claude drafted, commented out with `# TODO(review): background drafted by Claude`: `anti_windup`, `control_lyapunov_function`, `detectable`, `extended_kalman_filter`, `integrator_windup`, `invariance_kernel`, `linear_quadratic_gaussian`, `luenberger_observer`, `moving_horizon_estimator`, `observer`, `output_feedback`, `separation_principle`, `small_gain_theorem`, `smith_predictor`, `state_feedback`, `unbiased_estimator`, `unscented_kalman_filter`, `zeno_solution` (all in `collections/_definitions`).
  Uncomment each after review, then run `python3 scripts/link_dictionary_terms.py` on it.
  After this pilot, more batches were planned topic by topic: find candidates with the rule in `collections/README.md` ("Background"), list them for review, then draft.
- [ ] Memoryless: create a dictionary page for the memoryless property, and link "memoryless" to it in `collections/_definitions/geometric_distribution.md` (line 27).
- [ ] Disjoint Union: the graduate level (the coproduct in the category of sets) is drafted but commented out in `collections/_definitions/disjoint_union.md`.

## Search (SEO)

Done on 2026-12-15 (commit `75308f2`): generated meta descriptions and descriptive titles for definition pages (`_plugins/dictionary_seo.rb`, `_includes/seo.html`).
Suggested but not started:
- [ ] Answer common queries on the pages: the symbol (such as ⊔), its LaTeX command (`\sqcup`), and "X vs. Y" with a link to the distinction page, so search snippets can match those searches.
- [ ] Add structured data: schema.org `DefinedTerm` in a `DefinedTermSet` for the dictionary.
  Also `og:description` and `og:image` (such as a picture of the figure) for link previews; `og:title` still uses `page.title`, not `page.seo_title`.
- [ ] Check Google Search Console's queries for the dictionary pages to see which of these matters most.


# Style Guide
- Create a definition style guide.