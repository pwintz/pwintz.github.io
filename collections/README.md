This folder contains directories for each Jekyll collection for this website. 

This website has several Jekyll collections:

* `_writing_tips`
* `_latex_macros`
* `_uc_uaw_ase_2022-2025_contract`
* `_uc_uaw_gsr_2022-2025_contract`
* `_publications`

# How to add a collection. 

To add a collection:

1. Create a new folder `_collection_name` in `collections/`.
2. Add the collection to the `collections` property in `_config.yml`.

If `output: true` for a given collection, then each element of the collection will be rendered on its own page. 
The  default location of these pages is configured in `_config.yml` by 
```yml
permalink: /:categories/:title/
```


To change the layout used to render each item of the collection on individual pages, modify `defaults` property in `_config.yml` by adding a new `scope`.


# Documentation for each Collection

## Collections for the Dictionary of Fine Distinctions

This "Dictionary of Fine Distinctions" is a work in progress.
The goal is to make a series of pages that illuminate the differences between mathematical concepts where the distinction is subtle.

In mathematics, there are many terms and concepts that are highly similar.
Understanding the distinctions between definitions is essential for understanding their usage.
Many good authors will highlight the distinctions between definitions as they arise in their work, but we try to present a more extensive enumeration distinctions.

The goal of this document is to highlight the differences between similar or easily misused terms. 
There are several factors that confound this effort. 
1.
   Some terms have several conflicting definitions
2.
   Different terms are used for the same concept
3.
   Some terms have a general, difficult to understand term and a simpler term that applies in a specific case.
   An example would be “continuous function” for point-set topology vs. for real numbers.
We will present a list of distinctions.
Each distinction has two or more terms that are confused.
When there are several terms that are all similar, then we try to pick the fewest number that are most similar.
For each distinction, we give examples that clarify the dividing line between the concepts.

There are a _lot_ of potential distinctions we could write about, so it's worth prioritizing where to start. 
I think the following make sense to sort the topics into priority levels, based on how useful describing the distinction would be to readers. 

### High Priority

#### Easy
- [Types of dynamic set invariance](/collections/_distinctions/types_of_dynamic_set_invariance.md)
- [Types of vector_vs_vector_coordinate](/collections/_distinctions/vector_vs_vector_coordinate.md)
- [Types of dynamic stability](/collections/_distinctions/types_of_dynamic_stability.md)
- [Types of units_vs_dimension](/collections/_distinctions/units_vs_dimension.md)

#### Moderate
- [Types of continuous](/collections/_distinctions/types_of_continuous.md)
- [Types of vector_derivatives](/collections/_distinctions/types_of_vector_derivatives.md)
- [Types of vector_vs_covector](/collections/_distinctions/vector_vs_covector.md)

#### Hard
- [Types of continuous set-valued](/collections/_distinctions/types_of_continuous_set-valued.md)
- [Types of exogenous input](/collections/_distinctions/types_of_exogenous_input.md)
- [Types of tangent spaces](/collections/_distinctions/types_of_tangent_spaces.md)

### Mid-Priority
- [Types of statistical middles](/collections/_distinctions/types_of_statistical_middles.md)
- [Types of asymptotic_comparison](/collections/_distinctions/type_of_asymptotic_comparison.md)
- [Types of function_correspondence](/collections/_distinctions/type_of_function_correspondence.md)
- [Types of compactness](/collections/_distinctions/types_of_compactness.md)
- [Types of comparison functions](/collections/_distinctions/types_of_comparison_functions.md)
- [Types of differentiability](/collections/_distinctions/types_of_differentiability.md)
- [Types of extremal](/collections/_distinctions/types_of_extremal.md)
- [Types of sequence limits](/collections/_distinctions/types_of_sequence_limits.md)
- [Norm vs. metric vs. inner product](/collections/_distinctions/norm_vs_metric_vs_inner_product.md)
- [Dot product vs. inner product vs. bilinear form](/collections/_distinctions/dot_product_vs_inner_product_vs_bilinear_form.md)
- [Types of metric_spaces](/collections/_distinctions/types_of_metric_spaces.md)
- [Types of PDEs_boundary_conditions](/collections/_distinctions/types_of_PDEs_boundary_conditions.md)
- [Types of PDEs_eigenvalue_classification](/collections/_distinctions/types_of_PDEs_eigenvalue_classification.md)
- [Types of scalar derivatives](/collections/_distinctions/types_of_scalar_derivatives.md)
- [Sphere vs. Ball](/collections/_distinctions/sphere_vs_ball.md)
- [Types of separation axioms](/collections/_distinctions/types_of_separation_axioms.md)


### Low Priority
- [Types of adding](/collections/_distinctions/types_of_adding.md)
- [Types of array quantities](/collections/_distinctions/types_of_array_quantities.md)
- [Types of collections](/collections/_distinctions/types_of_collections.md)
- [Types of difference](/collections/_distinctions/types_of_difference.md)
- [Types of error](/collections/_distinctions/types_of_error.md)
- [Natural numbers](/collections/_distinctions/natural_numbers.md)
- [Cardinal vs. ordinal vs. nominal numbers](/collections/_distinctions/cardinal_vs_ordinal_vs_nominal_numbers.md)
- [Types of finite](/collections/_distinctions/types_of_finite.md)
- [Types of infinity](/collections/_distinctions/types_of_infinity.md)
- [Types of function transforms](/collections/_distinctions/types_of_function_transforms.md)
- [Types of illustrations](/collections/_distinctions/types_of_illustrations.md)
- [Element of vs. subset](/collections/_distinctions/element_of_vs_subset.md)
- [Subset vs. proper subset](/collections/_distinctions/subset_vs_proper_subset.md)
- [Types of nothing](/collections/_distinctions/types_of_nothing.md)
- [Types of Set Density](/collections/_distinctions/types_of_set_density.md)
- [Types of size](/collections/_distinctions/types_of_size.md)
- [Types of Set Sparsity](/collections/_distinctions/types_of_set_sparsity.md)
- [Types of splitting](/collections/_distinctions/types_of_splitting.md)
- [Types of unchanging](/collections/_distinctions/types_of_unchanging.md)
- [Types of symmetry](/collections/_distinctions/types_of_symmetry.md)
- [Types of reoccurring](/collections/_distinctions/types_of_reoccurring.md)
- [Types of real_numbers](/collections/_distinctions/types_of_real_numbers.md)
- [Types of maps](/collections/_distinctions/types_of_maps.md)
- [Parts of an expression](/collections/_distinctions/parts_of_an_expression.md)
- [Types of sameness](/collections/_distinctions/types_of_sameness.md)
- [Types of vector_vs_point](/collections/_distinctions/vector_vs_point.md)




### Structure

The dictionary has three collections:

- `_definitions`: One file per term, e.g., `continuous.md`.
  Rendered at `/dictionary/definitions/<name>` with `_layouts/definition.html`.
- `_distinctions`: One file per group of easily confused terms.
  Rendered at `/dictionary/distinctions/<name>` with `_layouts/distinction.html`.
- `_examples`: One file per example, e.g., `x_sq_on_reals.md`.
  Rendered at `/dictionary/examples/<name>` with `_layouts/example.html`.
  An example can be used by several distinctions, and is listed under every definition it addresses.
  An example does not need to be used by any distinction.

There are three index pages, all filterable by search text, subject, and level (and, for distinctions, kind) using `assets/ts/src/dictionary_filters.ts`.
The level filter sets a maximum: it shows the items available at that level or a simpler one.

- `/dictionary/distinctions/` (`collections/_pages/distinctions.html`) lists distinctions by subject.
  Its level filter shows a distinction only if every compared term has a definition at that level or a simpler one, and links from the filtered list open each distinction at that level (via `?level=`).
- `/dictionary/definitions/` (`collections/_pages/definitions.html`) lists definitions A–Z. A definition's subjects are the subjects of the distinctions that use it.
  Choosing a level shows the definitions that have that level or a lower one, each at the most advanced of those levels.
  Hovering over (or tapping) a level badge next to a term shows the term's definition at that level.
- `/dictionary/examples/` (`collections/_pages/examples.html`) lists examples by level.
  An example's subjects are the subjects of the distinctions that use it.

Filters are stored in the URL, so filtered lists can be linked to, e.g., `/dictionary/definitions/?subject=topology&level=undergraduate`.

To make Ctrl+click on links like `/dictionary/definitions/tangent-space` open the source file (`collections/_definitions/tangent_space.md`) in VS Code, install the local extension in [`dev/vscode-dictionary-links/`](/dev/vscode-dictionary-links/README.md).

Pages that are incomplete or not yet reviewed have `published: false`, so they are not rendered on the live site.
To publish a page, remove `published: false`.
Every file in these collections needs front matter.
Otherwise, Jekyll copies it to the site as a raw `.md` file.

**No time words for timeless facts:** Do not describe a mathematical truth with words about time, such as "always," "never," or "forever."
Write "The boundary of every set is closed," not "The boundary of a set is always closed," and "No distance is negative," not "A distance is never negative."
These words are fine when time is part of the subject, as in "the solution never reaches $0$" for a dynamical system.

**Line breaks:** Put each sentence on its own line, and do not break a line within a sentence, except before or after a long equation.
This applies to the Markdown body and to every multi-line YAML block (`text: |-`, `summary: >`, properties, `why: >-`).
Within a paragraph, a single line break renders as a space, so this does not change the output.

#### Definitions

Each definition has up to four levels (listed in `_data/definition_levels.yml`): `elementary`, `high-school`, `undergraduate`, and `graduate`.
Levels are optional, and each has a `text`, an optional `context` (e.g., "metric spaces"), an optional `figure` or list of `figures` (see [Figures](#figures)), and an optional `caveat` explaining where a simpler definition breaks down.

**Search results:** `_plugins/dictionary_seo.rb` gives each definition a page title that says what the page offers ("Disjoint Union: Definition, Examples, and Interactive Figure") and a meta description made from its lowest level's text, with the math in Unicode (search engines show it under the link).
Set `seo_title:` or `description:` (plain text, about 155 characters at most) in the front matter only to replace them on a particular page.

**Background:** A definition may have an optional page-wide `background: |-`, shown under a "Background" heading above the levels, whichever level is selected; the levels then get a "Definition" heading.
What a background says is described in the [Definitions Style Guide](/style-guide/definitions/#background).

Claude's drafts of backgrounds are commented out under `# TODO(review): background drafted by Claude; review, then uncomment.`
After uncommenting, run `scripts/link_dictionary_terms.py` on the file.

**Style:** How to write a definition (the defining sentence, agreement between levels, and what goes in the properties and notes) is described in the [Definitions Style Guide](/style-guide/definitions/) (`collections/_pages/definitions_style_guide.md`).
What each level's reader knows, and what a level may assume, is described in [LEVELS.md](LEVELS.md).

**Plain-text `term`:** A definition's `term` must not start with math (`$...$`), because the definitions index groups terms by their first letter. Use Unicode instead (e.g., `L² inner product`) and put the math form in `synonyms`.

**Antonyms:** List the slugs (file names) of definitions with the opposite meaning in `antonyms`, e.g., `antonyms: [invertible_matrix]` on `singular_matrix.md`.
The page header shows "opposite of" with a link to each antonym.
List the pair on both pages.

**Links:** Link the first mention of other defined terms (see [Link the first mention of other terms](/style-guide/definitions/#link-the-first-mention-of-other-terms)); `python3 scripts/link_dictionary_terms.py` lists unlinked mentions, and `--write` links them.
Links to dictionary pages that are not generated, because they are unpublished or do not exist, are shown in red with a dashed underline (by `_plugins/dictionary_broken_links.rb`).
Links to unpublished pages are red even in a local preview with `--unpublished`, where those pages are generated, so the preview shows which links will be broken on the live site.

On a definition's page, examples and then properties are listed in their own sections after the definition.
A property can instead be a map with `text` and `figure` (as in a level), to illustrate it with a figure below its text; the figure is shown on the definition's page, not in the collapsed list on a distinction's page.
On distinction pages, they appear in collapsed "Examples" and "Properties" lists under each definition, and examples above the selected level are hidden.

```yaml
---
title: Continuous function
term: continuous
applies_to: function
synonyms: []
antonyms: [discontinuous]  # slugs (file names) of definitions with the opposite meaning
levels:
  elementary:
    text: A function is continuous if you can draw its graph without lifting your pencil.
    caveat: This only works when the domain is one unbroken interval...
  undergraduate:
    context: metric spaces
    text: >
      A function $f : X \to Y$ is continuous if ...
properties:
  - |-
    Sums, products, and compositions of continuous functions are continuous.
---
Markdown body: notes on terminology and conventions.
```

#### Distinctions

```yaml
---
title: Continuous vs. uniformly continuous
kind: hierarchy        # An id from _data/distinction_kinds.yml.
areas: [analysis]      # Ids from _data/distinction_areas.yml (subjects), most relevant first. A page may have several.
summary: >
  A sentence giving context (what the terms have in common, or where they come up), then one or two sentences stating the distinction. Name the terms instead of writing "both" or "these", which rely on the title.
relation: uniformly continuous ⊂ continuous   # Or a list of `context` and `relation` pairs, one fact each (see the Distinctions Style Guide).
terms:                 # File names (without .md) in _definitions.
  - continuous
  - uniformly_continuous
examples_note: >-      # (Optional) How to read the example grid, e.g., "Each cell is the ___ of the function in that row."
examples:              # File names (without .md) in _examples, rendered as a grid with one column per term.
  - example: x_sq_on_reals
    why: >-                                     # Why the example is or is not each term, as a full explanation.
      $x \mapsto x^2$ is continuous.
      It is not uniformly continuous, because its graph gets steeper without bound.
see_also:              # File names (without .md) in _distinctions.
  - types_of_continuous
---
Markdown body: notes, common misuses, fine print.
```

**Titles:** When a siblings or family page compares more than two terms and the group has a good name, title it "Types of ..."
(e.g., "Types of stability," "Types of boundary conditions"); otherwise, list the terms ("Array vs. matrix vs. linear map").
Hierarchy pages list their terms, since the order shows the chain of inclusions.

**Order terms from easiest to most difficult,** both in the title and in `terms` (which sets the order of the definitions and of the columns of the example grid).
The most difficult term goes last: "Dot product vs. inner product vs. bilinear form," not "Bilinear form vs. inner product vs. dot product."
A term's lowest level is a guide; between terms at the same level, put the more abstract or more specialized one later.

**Synonyms pages are only for exact synonyms.** Use `kind: synonyms` only when the words mean exactly the same thing, such as "function" and "map."
Words for related but different concepts belong on a siblings or family page.

**A term that is an exact synonym of another gets a synonym page, not a definition.**
Give the page `synonym_of` (the slug of the canonical definition) instead of `levels`, `properties`, and examples, and use the Markdown body to say where each word is more likely to be used.
The page points to the canonical definition, and its body is shown under a "Usage" heading.
Examples list only the canonical term in `is`, `is_not`, `values`, and `why`, since listing the synonym too would repeat every verdict; on distinction pages, a synonym's column shows the canonical term's verdicts.
The build warns about examples that list a synonym (`_plugins/dictionary_index.rb`).

```yaml
---
title: Map
term: map
synonym_of: function
synonyms: [mapping]
---
- "Map" is more common than "function" when the function preserves some structure, ...
```

**Conflicting definitions get their own page.** A page with `kind: conflicting` lists only the rival meanings of one term (such as "range" or "total derivative"), each in its own definition file, plus closely related terms that help disambiguate.
Do not mix conflicting meanings into a siblings, family, or hierarchy page: leave the ambiguous term out of that page's `terms` and link to the conflicting page from a note.

On a distinction page, a level switcher (`assets/ts/src/definition_levels.ts`) shows one level of each definition and hides examples above that level.
Each definition's header also has buttons for the levels it has: hovering over one previews that level, and clicking it shows that definition (and its examples) at that level until the page-wide level changes.
Levels at which none of the terms has a definition are disabled.
If a definition has no version at the selected level, the nearest lower level is shown, or, failing that, its lowest level.
The reader's choice is remembered across pages.
Without JavaScript, all levels are shown.

**Style:** How to write a distinction (the order of ideas in the summary) is described in the [Distinctions Style Guide](/style-guide/distinctions/) (`collections/_pages/distinctions_style_guide.md`).

**Where to put a `why`:** An explanation about one term alone goes in the example file (see [Explain one term in the example file](/style-guide/examples/#explain-one-term-in-the-example-file)); a distinction's per-example `why` is only for the contrast between the page's terms, and is left out when there is no contrast to explain.

**Explanations (`why`) in distinctions:** Each example's `why` should stand on its own, without the table beside it.
Name the example (e.g., "$3 + 2x$", "The Cantor function"), not "It," and say what it is and is not for this page's terms, with the reason for each verdict.
For example, "$3 + 2x$ is a vector in the vector space of polynomials. It is not a coordinate vector, because it is not a list of numbers," not "It is an element of the vector space of polynomials, not a list of numbers."
When the example has values instead of verdicts, explain how the values arise or how they differ.

#### Examples

```yaml
---
title: '$f(x) = x^2$ on $\reals$'   # The example itself, in Markdown (usually with math).
level: high-school                  # The lowest level at which the example is appropriate.
description: >-                     # (Optional) Context needed to understand the example on its own.
  The squaring function, as a function $f : \reals \to \reals$.
is: [continuous]                    # Terms the example is an instance of (✓).
is_not: [uniformly_continuous]      # Terms the example is not an instance of (✗).
values:                             # (Optional) For worked examples: the term's value for this example.
  image: '$[0, \infty)$'
why:                                # (Optional) Why the verdict or value holds, by term.
  image: Squares of real numbers are exactly the nonnegative numbers.
---
Markdown body: a longer discussion (proofs, figures, variations).
```

In a distinction's grid, each cell shows the example's value for the term if it has one, and otherwise ✓ (`is`), ✗ (`is_not`), or – (not addressed).
Use `values` when the distinction is about which object is the ___ of a given thing (e.g., its domain, its rank, its mean), and `is`/`is_not` when it is about whether a thing is a ___.

**Examples that are terms:** Some examples are terms in their own right, such as "A Kalman filter."
Give such an example a `definition` (the file name of the definition, without `.md`).
The example's page then says "Definition: Kalman filter," and wherever the example is listed, a "(definition)" link follows its title.
The link is built from the file name, so it is shown as broken until the definition exists and is published.

**Style:** How to write an example (titles, descriptions, verdicts, values, and `why` entries) is described in the [Examples Style Guide](/style-guide/examples/) (`collections/_pages/examples_style_guide.md`).

Non-examples (terms in `is_not`) are listed beneath the examples of each definition.

**Levels:** On a distinction page, examples above the level selected in the level switcher are hidden, with a note saying how many are hidden.

**Detail:** A `detail` holds an object too large for the title, in Markdown: a statement in words, or a matrix as a display equation (e.g., `detail: '$$\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$$'`).
It is shown below the title on the example's page and in the by-example layout of distinctions.

**Tall matrices:** In prose (level texts, properties, notes, and `why`), put a matrix with more than two rows in its own display equation, not inline; a `$$...$$` in the middle of a sentence renders inline and squeezes tall matrices into the line.
Titles and `values` may keep such matrices inline.

**Math macros:** Write sets as `\setdef{1, 2, 3}` (not `\{ \}`, which kramdown turns into plain braces, or `\lbrace \rbrace`), the natural numbers and the real numbers as `\nats` and `\reals`, norms as `\norm{x}`, absolute values as `\abs{x}`, inner products as `\ip{x}{y}`, differentials as `\dx`, `\dy`, `\dz`, `\dt`, or `\diff{u}` (for other variables, such as `\diff{\mu}`) with no `\,` before them, since the macro adds that space, indexed families as `\family{A_i}_{i \in I}` (reader-selectable: $(A_i)_{i \in I}$ or $\{A_i\}_{i \in I}$), complex conjugates as `\conj{z}` (or `\conjOf{z + w}` for a compound argument), closures as `\closure{A}` (or `\closureOf{[0, 1)}`), set differences as `A \setdiff B`, and the domain of an operator as `\dom D` (defined in `assets/js/mathjax_config.js`).
Use `\norm` for vectors, such as the state $x \in \reals^n$, and `\abs` only for numbers.
Write unit vectors, such as the vectors of an orthonormal basis, as `\unitvect{e}_1`, which readers can show as $\hat{e}_1$ in the notation settings.
In a YAML flow list, quote a value that contains braces, e.g., `synonyms: ['$\abs{A}$']`.

**Math in YAML:** Use single quotes or block scalars (`>`) for values containing backslashes, and quote values containing `: `.
Use a literal block scalar (`|-`), not a folded one (`>-`), for a value that contains a display equation: a folded scalar turns the blank lines around `$$...$$` into single line breaks, so the equation stays in the paragraph and renders inline.
Write `f^{\prime}` instead of `f'` (smart quotes would change the apostrophe), and `\lvert x \rvert` instead of `|x|`.
Write `\ast` instead of `*` in math, such as `$T^{\ast}$` for an adjoint, because kramdown reads two asterisks in a paragraph as emphasis before MathJax sees the math, which deletes the asterisks and italicizes the text between them.

#### Lean

A definition or an example can end with a Lean section: statements in [Lean](https://lean-lang.org/), each followed by why it says the same thing as the text.
The Lean files are in `lean/PwintzLean/Dictionary/`, and `lean/README.md` describes how to build them and the rules for writing them.
`_plugins/dictionary_lean.rb` copies each statement out of its Lean file (a definition in full, a theorem without its proof), so the page shows exactly what Lean checks; `_includes/dictionary-lean.html` renders the section, collapsed under a quiet heading ("Lean Formalization of Subset", or "… of This Example") so that it does not draw novice readers, after the notes of a definition and at the end of an example; a link to `#lean` opens it.

```yaml
lean_file: Definitions/Subset     # lean/PwintzLean/Dictionary/Definitions/Subset.lean
lean:
  elementary:                     # A definition's level id, or an example's term slug or `example`.
    - name: IsSubsetOf            # (Optional) A top-level declaration in the Lean file.
      mathlib: [Set.Subset]       # (Optional) Declarations to link to their documentation.
      text: |-                    # Why the statement says the same thing as the text (Markdown).
        `IsSubsetOf A B` says that every element `x` of `A` is an element of `B`, ...
```

- **Definitions:** Each level id is a group, shown in level order under the level's name.
- **Examples:** Each term in `values`, `is`, and `is_not` is a group, shown in that order under the term, linked to its definition.
  The optional group `example`, shown first under "The example", holds Lean definitions of the example's objects, such as `def stepFunction (x : ℝ) : ℝ := …`, so that the statements can name them.
- An entry without `name` is only text, for a level or a verdict that Lean cannot state.
- **Notation:** The section starts with the entries of `_data/lean_notation.yml` whose `match` finds notation in the page's statements, collapsed in a box ("Lean notation used in this section"); a link to `#lean-notation` opens it.
  When a statement uses notation that the list does not explain, add an entry.
- **Reviews:** Paul reviews each entry (that its statement and text say what the page means) before it goes live.
  `npm run review:lean -- PAGE…` shows each unreviewed entry of the pages and asks whether to mark it reviewed (`--all` marks them all, `--unmark` clears them), and `npm run review:lean` lists the pages with unreviewed entries.
  The script records a fingerprint of the statement, the text, and the Mathlib links of each reviewed entry in `_data/reviews.yml`, under the page's file and the entry's key (`lean/<group>/<name>`, or the entry's position in its group when it has no name), so an entry that changes after its review counts as unreviewed again.
  The live site leaves unreviewed entries out (and the whole section, when none is reviewed); builds with `--unpublished` show them, with a "Not reviewed" tag.
  The [list of Lean formalizations](/dictionary/lean/) (unpublished) tags each unreviewed statement.
- **Warnings:** The build warns ("Dictionary Lean:") about a missing Lean file or name, `sorry`, a file that `lean/PwintzLean.lean` does not import (so `lake build` does not check it), a group that is not one of the page's levels or terms, and an entry without `text`.
- `lean_source_url` in `_config.yml` sets where the link to the Lean file at the end of the section points.
- `npm run test:lean-plugin` tests the plugin, and `npm run build:lean` checks the proofs.

What to write is described in the Lean sections of the [Definitions Style Guide](/style-guide/definitions/#lean) and the [Examples Style Guide](/style-guide/examples/#lean).

### Figures

A definition level or an example can have one figure, drawn on a canvas by a _widget_ in `assets/ts/src/figures/` (registered in `WIDGETS` in `assets/ts/src/dictionary_figures.ts`).
Before drawing something new, look for a widget below that already draws it: most new figures need only front matter.

**Where it goes:** In an example or a distinction, `figure` is a top-level key.
In a definition, it goes inside a level (`levels.high-school.figure`).

By default, the figure is shown near the top: below the detail and the description of an example, below the relation of a distinction, and below the `text` of a definition level.
To put it in the text instead, so that the text can introduce the figure and explain it:

- In the Markdown body of an example or a distinction, write `{% include dictionary-figure.html %}` on a line of its own, with blank lines around it, where the figure goes.
  The figure is then not shown at the top.
- In a definition level, the `text` introduces the figure, and the figure's optional `text_after` (Markdown, shown below the figure) explains it.

**Several figures:** An example or a distinction can have a map `figures` from names to figures, and its body places each one with `{% include dictionary-figure.html name="..." %}`.
Figures in `figures` are shown only where the body places them.
A definition level can have a list `figures` instead of one `figure`, each with its own `text_after`.

```markdown
---
figures:
  groups:
    widget: selections
    ...
  counts:
    widget: permutation-count
    ...
---
## Notes

Each gray group below is one combination, with its permutations below it.

{% include dictionary-figure.html name="groups" %}

There are 3 groups, and each group has 2 permutations.
```

```yaml
levels:
  high-school:
    text: |-
      ...
    figures:
      - widget: selections
        ...
        text_after: |-
          Each row of boxes is one permutation.
      - widget: ...
```

```yaml
figure:
  widget: function-plot            # A widget from the table below.
  aspect: 1 / 1                    # (Optional) Width / height of the canvas (default 4 / 3).
  params:                          # Settings for the widget (see the comment at the top of its file).
    x: [-3, 3]
    curves:
      - { f: "x^2", label: f }
    # calc_corner / key_corner: (Optional) move the calculation box or the key to another corner.
  caption: |-
    The graph of $f(x) = x^2$.
  alt: "The graph of f(x) = x squared, a parabola with its minimum at the origin."
```

**Captions** only say what is drawn (and, briefly, how to use the controls, such as "Drag $a$.").
Explanations go in the definition or the example's `why`.

**Alt text** (`alt`) is for readers who can't see the figure, so it says what the figure shows, not how it looks: name the mathematical objects and how they are related ("the interval from 0 to 1, which excludes 0", not "a hollow dot at 0"), and what the reader can change.
Never name colors, shading, line styles, or the shapes used to draw sets (ovals, disks, boxes).

**Conventions** (handled by the helpers in `widget.ts`, `plot2d.ts`, and `common/scene3d.ts`):
text in the figure matches the page (math is typeset by MathJax); calculations go in a box over a corner of the canvas (`showCalc`) and keys in another (`showKey`); sliders, menus, and buttons (`addSlider`, `addSelect`, `addButton`) go in a panel beside the canvas (below it only on a narrow screen), never in a row under the figure, and a menu's math label uses `mathLabel`; numbers that change keep a steady width; labels keep clear of curves; dots can show their values on hover (`HoverTips`); and plots where shapes or slopes matter use equal scales (`equal: true` in `function-plot`, and always in `plane`).
Controls go over the canvas (a box in a corner) or in a panel beside it, not below it; menus made with `addSelect` are drawn as blue fill-in slots (`.dict-figure__select select` in `_sass/minimal-mistakes/_distinctions.scss`), and a choice that the figure is about is a list of buttons (`addChoices`).

#### Available widgets

Each widget's file starts with a comment that lists all of its params.
"Used in" names a few files that use the widget, to copy from.

| Widget | Draws | Reader can | Main params | Used in |
|---|---|---|---|---|
| `function-plot` (`function_plot.ts`) | Graphs of functions of one variable, given by formulas (`expression.ts`), with dots for endpoints and points (each with an optional TeX `label`, centered on a side clear of the graphs, or on `label_side`); sequences as dots; a random sample of the variable, uniform on a curve's domain, as dots on the horizontal axis and diamonds on the graph, optionally named in the key (`sample`) | Hover over a sequence's terms or a sample's markers to see their values; select a term of a sequence, with a slider for $n$ or by pressing or dragging on the terms, to highlight it and show its value (`select`); draw a new sample; zoom the y-axis (`zoom`); point at a part named in the key (in the plot or the key) to highlight it; drag the labeled endpoints of a chord along the graph (`chord`), with a point sliding along it as λ goes from 0 to 1 and back (`lambda`), its height and the graph's worked out in a box; choose among versions of the plot with buttons (`choices`: each with a `label` and the params it changes; `choice_label` words the buttons' label, with math between \$ signs, `choices_full_size` makes the row as large as the page's text, and `choice` picks the first one shown); set numbers in the formulas with sliders (`sliders`); drag a probe $x$, its value beside it on the axis, with values worked out in a box (an @ in a value's TeX is $x$'s value) | `x`, `y`, `var`, `var_tex` (the variable on the axis, as TeX), `y_var`, `curves` (`f`, `from`, `to`, `ends`, `label`, `key`, `dash`, `color`, `discrete`), `select` (`n`, `tex`, the formula with @ for $n$, for a calculation below the slider, `curve`, `color`, `digits`), `points` (`at`, as numbers or formulas of the sliders' numbers, `label`, `key`), `segments` (`key`), `sliders` (`name`, `tex`, `min`, `max`, `value`, `step`, `color`), `formula` (TeX in a box, `@name` for a slider's value and `@{expr}` for a formula's), `controls_above`, `probe` (`at`, `name`, `from`, `to`, `values`, `digits`, `snap_to`, `hint`, `overlay`), `chord` (`curve`, `at`, `names`, `color`, `lambda`), `sample` (`n`, `curve`, `names`, `color`, `point_color`, `keys`, `seed`), `equal`, `zoom`, `choices`, `choice_label`, `choice` | `convex_function`, `monotonic_function`, `removable_discontinuity` (its probe has `snap_to`), `jump_discontinuity`, `infinite_discontinuity`, `oscillating_discontinuity` (definitions; the four discontinuities share one layout: the same window, $a = 1$ as a `tick`, and a `probe` with `on_graph`), `x_sq_on_reals`, `step_function`, `sequence_one_over_n`, `sequence_alternating` (these two and the other sequence examples have `select`), `decimals_of_sqrt_2_in_rationals`, `e_x_composed_with_ln_x_on_0_infinity`, `topologist_sine_curve`, the four `the_filter_h_s_eq_…` examples, `removing_slow_baseline_drift_from_an_ecg`, `x_uniform_on_minus_1_1_and_its_square` |
| `monotonicity` (`monotonicity.ts`) | The graph of a function $f$ with two points, at $x_1$ and $x_2$; below it, a box that compares $f(x_1)$ and $f(x_2)$ as the definition does, and a conclusion box that says whether $f$ has the property | Choose a nondecreasing, strictly increasing, nonincreasing, strictly decreasing, or non-monotonic function; drag $x_1$ and $x_2$ (a warning replaces the comparison unless $x_1 < x_2$) | `property` (`nondecreasing`, `strictly increasing`, `nonincreasing`, or `strictly decreasing`) | `nondecreasing_function`, `strictly_increasing_function`, `nonincreasing_function`, `strictly_decreasing_function` (definitions) |
| `triangle-inequality` (`triangle_inequality.ts`) | A triangle with sides A, B, C (or the arrows x, y, and x + y on axes, with `vectors`), and a box comparing one side with the other two together | Drag the corners (or the tips of x and x + y) | `vectors`, `points`, `x`, `y` | `triangle_inequality` (definitions) |
| `secant-tangent` (`secant_tangent.ts`) | The graph of f, the secant line through (x, f(x)) and (x + h, f(x + h)), and the tangent line at x; a box works out the difference quotient and f′(x) | Drag the point along the graph; set h with a slider | `f`, `x`, `h`, `x_range`, `y_range` | `ordinary_derivative` (definitions) |
| `reciprocals` (`reciprocals.ts`) | The set $\setdef{1/n \suchthat n \geq 1}$ as dots on the real line, labeled where there is room, and $0$, which is not in the set, as a hollow dot | Zoom in on $0$ with a slider | `name`, `max_zoom` (a power of 10) | `set_of_reciprocals` |
| `normal-sample` (`normal_sample.ts`) | A random sample of a normal quantity as dots along a number line, with μ and μ ± σ marked (no density curve) | Set μ and σ with sliders; draw a new sample | `mu`, `sigma`, `n` | `normal_distribution` (definitions) |
| `sample-paths` (`sample_paths.ts`) | Animated: sample paths of a random walk, a Poisson process, a Brownian motion, or a geometric Brownian motion (with its mean, `mean`), traced one after another without end, each in blue, then black and fading | Pick the process from a menu (several `processes`); pause and play (button in the corner); while paused, drag t, with the latest path's value at t labeled; set μ and σ of a geometric Brownian motion (`animate: false`: all `paths` at once, in colors, with a button for new samples) | `processes`, `paths`, `name`, `mean`, `animate` | `stochastic_process`, `sample_path`, `brownian_motion`, `geometric_brownian_motion` (definitions) |
| `binomial-coefficient` (`binomial_coefficient.ts`) | No drawing, like `permutation-count`: the calculation of $\binom{n}{k}$ as $n!/(k! \, (n - k)!)$ and as $P(n, k)/k!$, with $n$ and $k$ in their own colors | Type $n$ and $k$ in boxes stacked inside the parentheses of $\binom{n}{k}$ | `n`, `k`, `max_n` | `binomial_coefficient` (definition) |
| `permutation-count` (`permutation_count.ts`) | No drawing: the calculation of $P(n, k)$ as a product of $k$ factors and as $n!/(n - k)!$, with $n$ and $k$ in their own colors | Type $n$ and $k$ in boxes inside the parentheses of $P(n, k)$ | `n`, `k`, `max_n` | `number_of_permutations` (definition) |
| `factorial` (`factorial.ts`) | No drawing, like `permutation-count`: the calculation of $n!$ as the product $1 \cdot 2 \cdot 3 \cdots n$ (with a brace counting the $n$ factors once the middle ones are $\cdots$) and its value, with $n$ in its own color; $0! = 1$ as a product with no factors | Type $n$ in a box in front of the "!" | `n`, `max_n` | `factorial` (definition, high school) |
| `plane` (`plane_figure.ts`) | Sets, curves, and vectors in $\reals^2$ with equal scales, or a number line: disks, circles, polygons, parametric curves, segments, rays, lines, half-planes, vectors, points, intervals; the convex hull, conical hull, dual cone, polar set, affine hull, or span of points (`hull`, `kind`); the normal cone of a convex polygon at a point, moved to the point (`normal_cone`, `at`); a vector field and its trajectories; images under a linear map, moved by a vector (`shift`); a key naming shapes (`key`) | Drag points marked `drag` (with `name`, other shapes use them in place of coordinates: the ends of segments, rays, and vectors, the corners of polygons and hulls, the centers of disks (`center`), the starts of trajectories, and images such as `point: x` with a `map` and `shift`; `within` or `drag_within` keeps a point in a disk, annulus, or polygon; `away_from` keeps one off another; `snap_to` snaps one onto the corners and sides of a polygon; `drag_hint` words the instruction); click a line of symmetry to reflect the shapes (`reflect`); rotate them with a button (`rotate`); pause shapes that turn over and over (`spin`) | `x`, `y`, `grid`, `number_line`, `shapes` (each with `color`, `dash`, `open`, `label`, `label_at`, `label_side`, `words`, `key`, `map`, `shift`, `spin`; `arrow` on a curve; `at` for a `normal_cone`; `snap_to` for a dragged point), `field`, `reflect`, `rotate`, `spin`, `drag_within`, `drag_hint` | `convex_hull`, `conical_hull`, `affine_hull`, `dual_cone`, `polar_set`, `normal_cone`, `cone`, `trapping_region` (definitions), `a_square`, `rotating_a_square_by_90`, `annulus`, `figure_eight_curve`, `0_for_s_eq_0_1`, `swap_coordinates_map`, `the_circle_r_eq_1_for_rdot_eq_r_r_minus_1_dot`, `standard_basis_r2`, `projecting_1_3_onto_4_2`, `the_map_x_y_to_x_minus_y`, `open_0_1_and_open_1_2`, `set_v_v_2_geq_v_1_for_s_eq_set_x_y_y_geq_minus_x` |
| `diagram` (`diagram.ts`) | Boxes and arrows, or dots and lines: flowcharts, block diagrams, networks | — | `nodes` (`id`, `text`, `x`, `y`, `shape`), `edges` (`from`, `to`, `text`, `via`, `head`), `arrows` | `a_flowchart`, `dots_for_cities_and_lines_for_roads`, `the_image_of_1_2_3_under_doubling`, `series_vs_parallel_vs_feedback_connection` (choices with `calc`) |
| `complex-point` (`complex_point.ts`) | A complex number $z = a + b i$ in the complex plane: the arrow from $0$ to $z$ (its modulus), dashed segments for $a$ and $b$, and an arc for the argument $\theta$ (or two, for the positive and the negative arguments); a box calculates $\abs{z} = \sqrt{a^2 + b^2}$; the label of $z$ gives $a$ and $b$ in their colors; optionally the conjugate $\conj{z}$, or (with `polar: false`) only $z$ and its parts, with plain arrows from $0$ if `arrows`; with the conjugate and the parts, $-b$ as a dashed segment | Drag $z$ (it snaps to the grid) | `z`, `x`, `y`, `snap`, `drag` (false: z is fixed), `argument`, `negative`, `parts`, `polar`, `arrows`, `calc`, `conjugate` | `complex_modulus`, `complex_number`, `complex_conjugate` (definitions), `the_complex_number_3_plus_4i`, `the_complex_number_minus_1`, `the_complex_number_0` |
| `kernel-map` (`kernel_map.ts`) | A vector $\vect{x}$ and its image $A \vect{x}$ under a singular $2 \times 2$ matrix, with the kernel $\nullspace{A}$ as a dashed line and the line $\vect{x} + \nullspace{A}$ of vectors with the same image; a box calculates $A \vect{x}$ | Drag $\vect{x}$ (it snaps onto the kernel when close) | `matrix`, `x`, `range`, `snap` | `kernel` (definition) |
| `function-graph` (`function_graph.ts`) | The graph of a function with the point $(x, f(x))$ and dashed lines to the axes, with equal scales; a box calculates $f(x)$ and the point's coordinates; a warning, with $x$ in red, where $f(x)$ is undefined | Drag the point along the graph; choose the function from buttons (`functions`) | `fn` and `functions` (keys of `GRAPHS`: `square`, `line`, `abs`, `sqrt`, `sin`), `x`, `equation` | `graph_of_function` (definition), `a_drawing_of_y_eq_x_squared_on_coordinate_axes` |
| `integral` (`integral.ts`) | The signed area under a graph from $a$ to $b$, with the areas written in the regions; or a Riemann sum | Drag $a$ and $b$; with `riemann`, choose the function (from `RIEMANN_FUNCTIONS`), the number of subintervals and the sample points (which slide to their new places, in dark red, as are $t_k$ and $f(t_k)$ in the box) | `fn` (a key of `FUNCTIONS`), `riemann`, `functions` (with `riemann`, the functions to choose from), `a`, `b` | `definite_integral`, `riemann_integral` (definitions) |
| `improper-integral` (`improper_integral.ts`; its math is in `improper_integral_math.ts`) | Two plots, one above the other: a function with the area between a fixed endpoint and $t$ shaded, where $t$ goes to $\infty$ or to $0$; and that integral as a function of $t$, with a dashed line at its limit; a box below the plots gives the integral at $t$, the limit, and the improper integral, or says that it does not exist | Drag $t$ in either plot, or press "Sweep" (the axis grows as $t$ nears its right end); choose among six functions, three with an improper integral and three without | `fn` (a key of `IMPROPER`), `t` | `improper_integral` (definition) |
| `lebesgue-integral` (`lebesgue_integral.ts`; its math is in `lebesgue_integral_math.ts`) | A function $f \geq 0$ and a simple function $s \leq f$ with the values $c_1, \dots, c_n$; one value $c_k$ is chosen, with its set $A_k$ marked on the axis and the area $c_k \, \mu(A_k)$ shaded; a box below the plot adds up $\int s \diff{\mu}$ and gives $\int f \diff{\mu}$ | Choose among three functions; set $n$ with a slider; drag the values $c_k$ up and down | `fn` (a key of `LEBESGUE`), `n`, `functions` (the functions to choose from) | `lebesgue_integral` (definition) |
| `taylor` (`taylor.ts`) | A function and its Taylor polynomial $P_n$ at $a$, with $P_n(x)$ written out | Set the degree $n$; drag $a$ (`drag`) | `fn` (`sin`, `cos`, `exp`, `ln1p`, `geometric`), `at`, `drag`, `degree`, `max_degree`, `x`, `y` | `taylor_polynomial` (definition), `f_x_eq_1_over_1_minus_x_at_x_eq_0` |
| `density` (`density.ts`) | The standard normal density with a shaded area as a probability; or the CDF below it | Drag $a$ and $b$, or $x$; with `parameters`, sliders for $\mu$ and $\sigma$ | `mode` (`interval` or `cumulative`), `parameters` | `a_standard_normal_random_variable`, `cumulative_distribution_function`, `normal_distribution` (definitions) |
| `angle` (`angle.ts`) | An angle $\angle ABC$ and its measure; an arc of length $s$ on a circle of radius $r$; a signed angle between vectors; a rotation that can go around several times | Drag $A$ and $C$; set $r$; turn the segment; play a turn | `mode` (`angle`, `measure`, `signed`, `rotation`), `show_measure`, `parts`, `square`, `face` (`clock`, `wheel`), `start`, `play`, `fixed` (rotation mode, true: no dragging) | `the_corner_of_a_square`, `turning_a_clocks_minute_hand_from_12_to_3`, `angular_measure`, `angle_geometric_figure` (definitions) |
| `neighborhood` (`neighborhood.ts`) | A set in the plane and a point $x$ with an open ball around it that fits inside | Drag $x$ (it snaps to the boundary, where no ball fits) | `set` (`closed` or `open`), `ball`, `name`, `point`, `says` (`ball`: only the ball's radius and that it is in the set, in a box) | `neighborhood`, `open_neighborhood`, `metrizable` (definitions) |
| `separation-axioms` (`separation_axioms.ts`) | Two points or closed sets in the plane (in black), and open sets $U$ (blue) and $V$ (orange), with dashed edges, that separate them; or a space where no open sets separate them: the Sierpiński space (for T₁), the line with two origins (in black), with $U$ and $V$ as rounded rectangles and their overlap in dark red, or $\reals$ with the K-topology (Hausdorff, but not regular), with $U$ around $0$ and $V$ as intervals around the points $1/n$; or the Sorgenfrey plane (Hausdorff and regular), with half-open squares | Drag the points and sets, and $U$ and $V$ follow (with a warning when the points are not distinct, or a closed set meets the other object); choose $x$ in the Sierpiński space, which is drawn with all of its open sets, from a menu or by clicking a point; drag the edges of $U$ and $V$ in the K-topology; drag $U$ and $V$ on the line with two origins (with warnings when $U$ or $V$ is not open or does not contain its point or set); below every version, a box with the values of $U$ and $V$ and whether $U \cap V$ is empty (for T₁, why $\setdef{x}$ is closed or not), and a box with the conclusion; choose the space with buttons (`choices`, each with an optional `description` shown below the buttons, inside the figure's frame with `choices_framed`, which work for every widget) | `axiom` (`t1`, `hausdorff`, `regular`, `normal`, or `none` for a figure of the space's open sets alone, for examples), `space` (`plane`, `sorgenfrey` (not for `normal`), `k-topology`, `two-origins`, `sierpinski`), `grid` | `T1_space`, `hausdorff_space`, `regular_space`, `normal_space` (definitions); `the_real_numbers_with_the_k_topology`, `the_sorgenfrey_plane`, `the_line_with_two_origins` (examples) |
| `relative-interior` (`relative_interior.ts`) | A segment $C$ in the plane, the line through it (its affine hull), and a point $x$ with an open ball around it, with the part of the line in the ball highlighted; a box says whether that part is in $C$ for some $r > 0$, and a verdict says whether $x$ is in the relative interior of $C$ | Drag $x$ along $C$ (it snaps to the ends, where no ball fits) | `segment`, `point`, `view` | `relative_interior` (definition) |
| `neighborhood-basis` (`neighborhood_basis.ts`) | The balls of radius $1/k$ around a point, and an open set $U$ | Drag and shrink $U$ | `name` | `first_countable` (definition) |
| `self-similar` (`self_similar.ts`) | A segment, square, or fractal (Cantor set, Sierpiński triangle, Koch curve) as $N$ copies of itself scaled by $r$; covers by small balls, for the Hausdorff dimension | Choose the shape, the construction step, and the exponent $s$ | `shape`, `steps` | `the_cantor_set`, `the_koch_curve`, `closed_unit_interval` |
| `quadcopter` (`quadcopter.ts`) | A hovering drone and the signals acting on it: wind gusts, GPS noise, motor commands, an unmodeled payload | Set the strength; pause the animation | `scenario` (`gust`, `gps`, `motors`, `payload`) | `a_gust_of_wind_hitting_a_quadcopter_drone`, `jitter_in_a_quadcopter_drones_gps_position` |
| `probability-tree` (`probability_tree.ts`) | A probability tree drawn from left to right: events and their conditional probabilities on the branches, and the probability of each path at its leaf | Choose a probability to calculate (the multiplication rule, the law of total probability, or a conditional probability by Bayes' rule), or click a leaf; the paths used are highlighted and the calculation is written out; with `sliders`, set branch probabilities, and with `independence`, see whether two events are independent | `tree` (`event`, `p`, `children`), `queries` (`find`, `given`, `label`), `branch_labels`, `leaf_probabilities`, `sliders`, `independence`, `show` | `conditional_probability`, `probability_tree`, `statistical_independence` (definitions), `a_positive_result_on_a_disease_test` |
| `k-selection` (`k_selection.ts`) | The undergraduate pictures, in the style of `selections`: a $k$-permutation as a function $\sigma : \setdef{1, \dots, k} \to S$ (arrows from dots to tokens, and the list $(\sigma(1), \dots, \sigma(k))$), with repeated outputs in orange; or a $k$-combination as a subset $T$ of $S$ | Choose $n$, $k$, and each $\sigma(i)$ in menus in a sentence above the drawing; click elements of $S$ to choose $T$; a sentence below says whether $\sigma$ is injective or what $T$ is | `mode` (`function`, `subset`), `n`, `k`, `sigma`, `subset` | `permutation`, `combination` (definitions) |
| `lyapunov` (`lyapunov.ts`) | Animated, 3D: the graph of a Lyapunov function over the phase plane (level curves on the floor and on the graph), a solution moving across the level curves and its lift sliding down the graph, the sublevel set through it shaded, and a graph of $V(x(t))$; the calculations of $V$ and $\dot{V}$ | Choose the system (damped spring, spiral, damped pendulum); drag to turn the view; click the graph or floor to start a solution there; pause | `system`, `start` | `lyapunov_function` (definition) |
| `lie-derivative` (`lie_derivative.ts`) | Two views side by side (stacked when narrow). On the left, the swirling vector field $\vect{f}(\vect{x}) = 1.5 (\sin x_1 \cos x_2, -\cos x_1 \sin x_2)$ as short arrows, level curves of $V(\vect{x}) = ((x_1^2 - 2.25)^2 + 2 (x_2^2 - 1)^2)/32$ (four local minima, at $(\pm 1.5, \pm 1)$), and, at a point $\vect{x}$, the arrows $\nabla V(\vect{x})$ and $\vect{f}(\vect{x})$ and the level curve through $\vect{x}$ with the set where $V \leq V(\vect{x})$ shaded. On the right, the graph of $V$ in 3D with the same set darker and $\vect{f}(\vect{x})$ lifted onto the graph. A box gives only $L_{\vect{f}} V(\vect{x}) = \ip{\nabla V(\vect{x})}{\vect{f}(\vect{x})}$ and its value; after the first drag, a verdict says whether $V$ increases or decreases along $\vect{f}(\vect{x})$ | Drag $\vect{x}$ (it snaps to `snap`); turn the 3D view | `x`, `snap` | `lie_derivative` (definition, high school) |
| `lie-bracket-loop` (`lie_bracket_loop.ts`) | The fields $\vect{f}(\vect{x}) = (1, x_1)$ and $\vect{g}(\vect{x}) = (-x_2, 1)$ and their Lie derivative $L_{\vect{f}} \vect{g}(\vect{x}) = (-x_1, x_2)$ as arrows at $\vect{x}$; the loop that follows $\vect{f}$, $\vect{g}$, $-\vect{f}$, $-\vect{g}$ for time $t$ each, and its gap $\vect{d}(t)$, dashed; a box works out $L_{\vect{f}} \vect{g}(\vect{x})$ with Jacobian matrices and gives $\vect{d}(t)/t^2$ | Drag $\vect{x}$; a slider sets $t$ | `x`, `t`, `snap`, `aspect` | `lie_derivative` (definition, undergraduate) |
| `one-form-walk` (`one_form_walk.ts`) | The wind $(-y/2, x/2)$, which turns around the origin, as short arrows, and a curved walk from $A$ through $C$ to $B$ (a parabola; along a straight walk every step would get the same value) cut into steps, each blue where the wind helps ($\omega_{\vect{p}}(\vect{v}) > 0$) and orange where it slows; with `words`, 8 steps, no axes, and no numbers; otherwise a box gives $\omega$ and the sum over the steps | Drag $A$, $B$, and $C$ (they snap to 0.5); a slider sets the number of steps $n$ (without `words`) | `words`, `steps`, `a`, `b`, `c` | `differential_form` (definition, elementary and high school) |
| `form-calculator` (`form_calculator.ts`) | No drawing: with `mode: two-form`, a 2-form $\omega$ on $\reals^2$ (one coefficient) or $\reals^3$ (three) applied to $\vect{u}$ and $\vect{v}$ (in an "Evaluate" section), worked out through the minors $u_i v_j - u_j v_i$, and $\omega(\vect{v}, \vect{u}) = -\omega(\vect{u}, \vect{v})$; with `mode: wedge`, the steps that simplify $\alpha \wedge \beta$ into a 2-form (distribute, drop $\dx_i \wedge \dx_i$, reorder, collect), then $\alpha \wedge \beta$ evaluated at $\vect{u}$ and $\vect{v}$ | Type the coefficients and the entries of $\vect{u}$ and $\vect{v}$ (column vectors) in boxes | `mode`, `coefficients`, `alpha`, `beta`, `u`, `v` | `differential_form` (definition, undergraduate), `wedge_product` (definition) |
| `storage-function` (`storage_function.ts`) | Animated: a block on a spring and a damper pushed by a force, above a plot of the stored energy and the dissipated energy, stacked, with the initial energy plus the supplied energy along the top | Choose the input; set the damping; pause | `input`, `damping` | `storage_function` (definition) |
| `connected` (`connected.ts`) | Round pieces that merge into one piece, like drops of water, when they touch or come close, each piece in its own color, with a box saying whether the shape is connected and (with `simply`) whether it is simply connected, its holes shaded | Drag the pieces | `disks`, `simply`, `components` ("set" and "component" instead of "shape" and "piece" in the box) | `connected` (definition), `connected_vs_path_connected_vs_simply_connected` (distinction) |
| `rotation` (`rotation.ts`) | Animated, 3D: an airplane turned by a rotation of space (drawn by `rotation/airplane_view.ts`, like the 3D rotation tool), with a faint copy before the rotation, its axes $R\vect{e}_1, R\vect{e}_2, R\vect{e}_3$, the fixed axes, and the axis of rotation with an arc for the angle; optionally the rings of a $z$-$y$-$x$ gimbal | Drag to turn the view; pause the repeating turn (with `euler`, the yaw, the pitch, and the roll turn one after another) | `axis`, `angle` (degrees), or `euler` ([yaw, pitch, roll]), `show_axis` (false: no axis or angle drawn), `gimbal`, `view` | `identity_rotation`, `a_rotation_by_90_degrees_about_the_z_axis`, `a_rotation_by_90_degrees_about_the_y_axis` |
| `set-map` (`set_map.ts`) | A function between two small sets: dots in a domain oval and a codomain oval, with an arrow from each input to its output; highlights the domain, codomain, range, an image $f(A)$, or a preimage $f^{-1}(B)$ with $A$ and $f(A)$ (or $B$ and $f^{-1}(B)$) in different colors; checks injective, surjective, bijective, and identity (`identity`: the codomain is the domain and each input maps to itself), marking shared outputs and missed elements of the codomain in orange. The menus, the set equations, and the checks go in a panel on the right (below the canvas on a narrow screen) | Set each output $f(x)$ and choose the codomain (`edit`, `codomains`); type the domain and the codomain, such as "1, 2, 3" (`edit_sets`); choose the set to show from a list of buttons (`show: choose`, using `addChoices` in `widget.ts`); click dots to change $A$ or $B$; hover over a dot for its output or preimage | `domain`, `codomain`, `map`, `name`, `edit`, `edit_sets`, `codomains`, `check`, `show`, `a`, `b` | `surjective`, `injective`, `bijective`, `domain`, `codomain`, `range_image`, `image`, `preimage`, `identity_function`, `inclusion_map` (definitions), `domain_vs_range_vs_codomain_vs_image_vs_preimage`, `identity_function_vs_inclusion_map`, `students_in_chairs_one_each`, `students_in_chairs_some_empty`, `students_in_chairs_some_shared` |
| `selections` (`selections.ts`) | Every way to choose $k$ of $n$ lettered objects: permutations as rows of boxes, combinations as round bags with loose tokens, or both, with each combination above its $k!$ permutations in a group; a sentence below with the counts, such as "There are 6 permutations, so $P(3, 2) = 6$" | Choose $n$ and $k$ in menus in a sentence above the drawing that also shows the set of objects (`choose`); point at a group to highlight it | `n`, `k`, `show` (`permutations`, `combinations`, `both`), `choose`, `highlight_set`, `highlight_list` | `permutation`, `combination` (definitions), `permutation_vs_combination`, `the_set_a_b_from_a_b_c` |
| `arens-fort` (`arens_fort.ts`) | The Arens–Fort space $\nats^2$ with a chosen set and its columns | Choose the set | — | `the_arens_fort_space` |
| `data-summary` (`data_summary.ts`) | No drawing (`worked.ts`): statistics of a typed list of numbers, worked out exactly from the formula to the value, one block each (under a heading naming it, when there are several): mean, median, mode, range (each of these three sorts the list and marks the numbers it uses), variance, sample variance, standard deviation, geometric mean | Type the numbers | `data`, `show`, `words` (`mean(…)` instead of $\bar{x}$), `colors` (data blue, mean orange, in the mean and the variances), `label`, `max` | `arithmetic_mean`, `median`, `standard_deviation` (definitions), `types_of_statistical_middles` |
| `mean-points` (`mean_points.ts`) | Numbers as points over their places in the list (1, 2, 3, …), with their mean as a dotted line across the plot; a box works out the mean, as `data-summary` with `words` does. With `stat`, the line marks the maximum or the minimum instead, and its point has the line's color | Drag the points up and down (they snap to whole numbers) | `data`, `stat` (`mean`, `maximum`, `minimum`), `max`, `snap` | `arithmetic_mean`, `maximum`, `minimum` (definitions) |
| `truth-table` (`truth_table.ts`) | No drawing: the truth table of a typed formula, with a column for each letter and one for the formula, the formula's values in color (true dark green, false dark red), and conclusions, each in its own box below the table's box, that say whether it is a tautology or satisfiable, or whether the two sides of A ⟺ B are equivalent, with labeled arrows to the rows that show it | Pick each letter's value in a menu in the letter's color ("Value of p:"; blue, orange, violet, gray) above the table, which shows the steps that find the formula's value ("Value of p ∧ ¬q", "= true ∧ ¬false", "= true ∧ true", "= true"), or click a row, then move through the rows with the up and down arrow keys; type a formula in words, symbols, ASCII, or TeX, such as `\wedge` (buttons type ¬ ∧ ∨ ⟹ ⟺ and parentheses, and are disabled where the symbol can't come next); each connective in the box is deleted as a whole | `formula`, `editable` (`false` for a fixed formula, with no box), `connective_choice` (`true` for a button for each of ¬, ∧, ∨, ⟹, ⟺, with its word and symbol, in place of the box: the formula is the pressed one's, `p ∧ q` or `¬p`), `connective_menu` (`true` for menus that change only the connectives, `p [∧] q`, in place of the box), `statements` (a sentence for each letter, shown in quotation marks), `words` (`true` to write the connectives as words, `p and q`), `start` (the letters' values at the start, such as `{ p: true, q: false }`), `fixed` (`true` to keep the letters at the values in `start`, with no menus and no clicking of rows), `formulas` (a list of formulas with a button for each, in place of the box), `pick` (`false` to leave out the menus; otherwise the table is below a rule, under the heading "Truth Table", with the picked row's values in boxes in the menus' colors), `checks` (`tautology`, `satisfiable`, `equivalent`), `max_vars` | `truth_table`, `tautology`, `satisfiable`, `logical_connective`, `negation`, `converse_statement`, `inverse_statement`, `contrapositive`, `propositional_formula` (definitions); `negation_vs_converse_vs_inverse_vs_contrapositive` (distinction); `the_logical_connective_…`, `p_land_neg_q`, `the_truth_assignment_p_true_q_false` (examples) |
| `determinant` (`determinant.ts`) | No drawing: a typed 2 × 2 or 3 × 3 matrix and its determinant (ad − bc with the diagonals in color, or the expansion along the first row with each term in color), or its minor $M_{ij}$ with row $i$ and column $j$ crossed out, or its cofactor $C_{ij}$ (and, with `expand`, the expansion along row $i$) | Type the entries; choose $i$ and $j$ in menus | `matrix`, `mode` (`det`, `minor`, `cofactor`), `i`, `j`, `expand` | `determinant`, `minor`, `cofactor` (definitions), `determinant_vs_minor_vs_cofactor` |
| `discrete-distribution` (`discrete_distribution.ts`) | Bars of $P(X = k)$ for a binomial, Bernoulli, geometric, or Poisson distribution, one bar in color with its probability worked out in a box; optionally the mean, as a dashed line; with `summary`, a sentence that says what the chosen probability means ("The probability that the event happens twice in one unit of time is …") | Set the parameters with sliders; click or drag over the bars (or use a slider) to choose $k$ | `dist`, `n`, `p`, `lambda`, `k`, `mean`, `summary` | `binomial_distribution`, `poisson_distribution`, `expected_value` (definitions) |
| `operation-table` (`operation_table.ts`) | No drawing: the table of addition, subtraction, or multiplication modulo $n$ on $\setdef{0, …, n − 1}$ or its nonzero elements, with the identity's entries tinted, and sentences that check closure, associativity, commutativity, the identity, inverses, and whether it is a group, each with the entries that show it | Choose the set, the operation, and $n$ in menus in a sentence | `n`, `op` (`add`, `subtract`, `multiply`), `set` (`all`, `nonzero`), `checks`, `fixed` (menus to leave out: `set`, `op`, `n`, or true for all), `ops` (the operations in the menu) | `addition_modulo_5`, `multiplication_modulo_6_on_1_to_5`, `integers_mod_6` (examples) |
| `decimal-expansion` (`decimal_expansion.ts`) | No drawing: the long division of a typed fraction $p/q$, a row per step, until the remainder is 0 or repeats (the repeating rows tinted), and the decimal with a bar over its repeating digits | Type $p$ and $q$ | `p`, `q`, `max_q` | `rational_number` (definition), `types_of_real_numbers` |
| `list-convolution` (`list_convolution.ts`) | No drawing: the convolution of two typed lists, each $c_k$ worked out; a table with $b$ flipped and slid under $a$ for one $k$; optionally the product of the polynomials | Type the lists; choose $k$ in a menu | `a`, `b`, `k`, `polynomials`, `max`, `fixed` (true: the lists can't be changed) | `convolution` (definition), `the_sum_of_two_fair_dice_as_a_convolution`, `convolution_of_1_2_and_1_3` |
| `weighted-average` (`weighted_average.ts`) | No drawing: a weighted average of typed values and weights, or the expected value from values and probabilities, with each value over its weight in a table | Type the values and the weights | `values`, `weights`, `mode` (`average`, `expected`), `max`, `fixed` (true: the boxes can't be changed) | `weighted_average`, `expected_value` (definitions), `credit_weighted_grades`, `fair_die` |
| `balance` (`balance.ts`) | Stacks of equal blocks on a beam marked with the numbers 0 to 8, which balances on a support at the weighted average; each stack stands at a value, and its number of blocks is the value's weight; a box works out the weighted average | Drag a stack left and right (its value), its top up and down (its weight), or the support, which tips the beam and springs back when released | `values`, `weights` (at most three of each) | `weighted_average` (definition) |
| `weighted-average-function` (`weighted_average_function.ts`) | A weight function $w \geq 0$ on $[0, 4]$, and below it a function $f$, thicker and darker where $w$ is larger, with a line at the weighted average of $f$; a box gives $\int w f / \int w$ | Drag each curve up and down at the whole numbers | `w`, `f` (the heights at $0, 1, 2, 3, 4$) | `weighted_average` (definition) |
| `distances` (`distances.ts`) | Two points $p$ and $q$ on a grid with the Euclidean distance (a segment), the taxicab distance (a path along the grid), and the Chebyshev distance (the longer leg), each named beside it and worked out in a box; or the norms of a vector $x$; optionally the unit balls, or only the unit balls with a key | Drag the points (they snap to the grid) | `show`, `of` (`distance`, `norm`), `p`, `q`, `x`, `unit_balls` (`true`, `only`), `snap`, `leg_labels` | `euclidean_distance`, `one_norm` (definitions), `types_of_distances`, `types_of_norms` |
| `dot-product` (`dot_product.ts`) | Two vectors $x$ and $y$, $x \cdot y$ worked out from the entries, and, with `angle` (the default), the angle θ between them (a right-angle mark when $x \cdot y = 0$) and $x \cdot y$ worked out from $\norm{x} \norm{y} \cos θ$; optionally the Cauchy–Schwarz inequality, the coordinates in the tips' labels, the lengths beside the arrows, and the projection of $y$ onto the line of $x$ with its length $\norm{y} \abs{\cos(θ)}$; optionally the values in the labels, with only the inequality in a box at the bottom, and rectangles with areas $\norm{x} \norm{y}$ and $\abs{x \cdot y}$; with `orthogonal`, a verdict (blue or orange) on whether $x \cdot y = 0$, so that $x$ and $y$ are orthogonal, and a shorter box | Drag the tips (they snap to a grid) | `x`, `y`, `angle`, `cauchy_schwarz`, `snap`, `decimals`, `vectors`, `coordinates`, `lengths`, `projection`, `values`, `rectangles`, `orthogonal`, `keep_orthogonal` (the other vector turns smoothly to stay orthogonal), `calc` (false hides the box of calculations), `theta` (false hides θ), `cosine`, `names` (such as `[u, v]`) | `dot_product`, `orthogonal_vectors`, `cauchy_schwarz_inequality` (definitions) |
| `euler-method` (`euler_method.ts`) | The solution of $x^{\prime} = λx$, $x(0) = 1$, and the forward or backward Euler values (or both), with the factor of each step worked out; a line below says when the forward values grow. With `system: rotation`, the phase plane of $x^{\prime} = A x$, $A = [0, -1; 1, 0]$, $x(0) = (1, 0)$: the unit circle and the values spiraling out (forward) or in (backward), with the matrix of each step worked out. With `system: step`, one step of each method from $x_0 = 1$ over the slope field, with the forward slope $λx_0$, the exact average slope, and the backward slope $λx_1$ compared. With `system: cubic`, $x^{\prime} = -x^3$, $x(0) = x_0$, with the first step of each method worked out | Set $h$ and λ with sliders ($h$ only with `system: rotation`, `step`, or `cubic`) | `method` (`forward`, `backward`, `both`), `lambda`, `h`, `t_max`, `x0` (`cubic`), `system` (`scalar`, `rotation`, `step`, `cubic`) | `forward_euler_method`, `backward_euler_method` (definitions), `forward_vs_backward_euler_method`, `euler_steps_of_size_0_5_for_x_prime_eq_minus_10_x`, `one_euler_step_of_size_0_5_for_x_prime_eq_x` |
| `runge-kutta` (`runge_kutta.ts`) | Explicit Runge–Kutta methods (forward Euler, midpoint, Heun, classical RK4) for $x^{\prime} = x \cos t$, $x(0) = 1$, with the solution $e^{\sin t}$. With `view: step`, one step from $(0, 1)$ over the slope field: the trial points, the slope $k_i$ at each one, the dashed trial steps in the color of the slope they follow, and the step to $x_1$, with each $k_i$, $x_1$, $x(h)$, and the error worked out. With `view: values`, the values of each method up to `t_max`, with the largest error of each. With `view: error`, the error at $t = 2$ against $h$ on logarithmic axes (lines of slope $1$, $2$, $4$), with the error at the chosen $h$ and the factor $e(h)/e(h/2)$ | Set $h$ with a slider; with `view: step` and several `methods`, choose the method with buttons | `view` (`step`, `values`, `error`), `method` (`euler`, `midpoint`, `heun`, `rk4`), `methods` (list), `h`, `t_max` | `runge_kutta_method` (definition) |
| `regulation` (`regulation.ts`) | The output of $\dot{y} = -y + u + d$ from $y(0) = 0$ over time, with a constant set point $r$ (dashed) and a step disturbance $d$ that jumps to $D$ at $t_d$ (plotted below), under open-loop control $u = r$, P control $u = r + k(r - y)$ (or $u = k(r - y)$ without the feedforward), and PI control $u = k(r - y) + k_i \int_0^t (r - y) \, d\tau$; the box gives each control law and the value $r + D$, $r + D/(1 + k)$ (or $(k r + D)/(1 + k)$), or $r$ that its output settles at | Set $D$ and $k$ with sliders | `controllers` (list of `open-loop`, `p`, `pi`), `r`, `d`, `k`, `ki` (default $k$), `feedforward` (default `true`), `t_d`, `t_max` | `regulation` (definition), `u_eq_4e_for_dot_y_eq_minus_y_plus_u_with_set_point_1`, `u_eq_4e_plus_2_int_e_for_dot_y_eq_minus_y_plus_u_with_set_point_1` |
| `polynomial-roots` (`polynomial_roots.ts`) | From the top down: a typed polynomial of degree 1 to 4 above its graph (real roots as dots); its roots as colored buttons above the complex plane (every root, in the same colors); and the chosen root plugged into $p$ to show $p$ is $0$ there (exactly for roots with rational parts, otherwise rounded) | Type the coefficients in boxes inside $p(x)$; choose the degree; pick a root by its button or its dot | `coefficients`; `complex: false` for real roots only, on a number line, with a note when there are complex roots | `root_of_polynomial`, `polynomial_equation` (definitions) |
| `wave-sum` (`wave_sum.ts`) | Two sinusoids (above) and their sum (below): beats with their envelope, interference with a phase difference (or a path difference, or, with `amplitude`, a fixed phase and a changing amplitude $A_2$), or an animated standing wave with its nodes; beats and interference draw the sum over the two waves stacked as filled bands; the beat frequency, the amplitude of the sum, or the nodes in a box | Set the frequencies, the phase, or the path difference with a slider; pause the standing wave | `mode` (`beats`, `interference`, `standing`), `f1`, `f2`, `phase`, `path`, `difference`, `wavelength`, `amplitude`, `a2`, `fixed` (true: no slider for interference) | `beats`, `interference`, `standing_wave` (definitions), `two_speakers_heard_2_m_and_2_5_m_away` |
| `oscillation-frequency` (`oscillation_frequency.ts`) | Animated: a mass bobbing on a spring, beside a graph of its height $y$ over the last 5 seconds that scrolls to the left like a strip of paper under a pen (the pen level with the mass); an arrow between the last two crests marks the period $T$ (orange), fading out of its old place and into its new one when a new crest appears; a box works out $f = 1/T$ | Set the frequency $f$ or the period $T$ with sliders, which move together; pause | `f` | `frequency_oscillation` (definition, high school) |
| `refraction` (`refraction.ts`) | A ray of light meeting the boundary between two materials, reflecting and refracting at the angle from Snell's law (worked out in a box), or reflecting totally past the critical angle | Drag the start of the ray; choose the materials in menus | `top`, `bottom` (`air`, `water`, `glass`, `diamond`), `angle` | `refraction`, `index_of_refraction`, `total_internal_reflection` (definitions), `a_straw_in_a_glass_of_water` |
| `regression` (`regression.ts`) | Data points with their least squares line and residuals, and (with dashed lines at $\bar{x}$ and $\bar{y}$) their covariance or correlation, worked out in a box; with `interpolant`, also the polynomial through all of the points (green), whose squared errors add up to $0$ | Drag the points (they snap to a grid) | `points`, `show` (`line`, `covariance`, `correlation`, `interpolant`), `snap`, `notation` (`data`: $r$, $\bar{x}$; `random-variables`: $\rho(X, Y)$, $\mu_X$) | `linear_regression`, `regression`, `correlation`, `covariance` (definitions), `interpolation_vs_regression` |
| `correlation-cloud` (`correlation_cloud.ts`) | Many random points (normally distributed) whose correlation is exactly the chosen value, drawn anew each time it changes, and on a line at $\pm 1$; a sentence says whether $y$ tends to rise or fall as $x$ rises | Set the correlation with a slider; draw new random points with a button | `r`, `n` | `correlation` (definition, high school) |
| `limit-inferior`, `limit-superior` (`limit_inferior.ts`) | The terms of a sequence, with the terms from $a_n$ on in color, a solid line at their infimum $\inf_{k \geq n} a_k$, and a dotted line at the limit inferior (or the suprema and the limit superior); a box gives both values | Choose the sequence with buttons; set $n$ with a slider | `sequence` (`oscillating`, `alternating`, `shrinking`, `reciprocals`, `negative_reciprocals` (only `limit-superior`), `integers`), `n`, `terms` | `liminf`, `limsup` (definitions) |
| `sequence-limit` (`sequence_limit.ts`) | The terms of a sequence, its limit $L$ (labeled), the band within ε of $L$, and the smallest $N$ after which every term is in the band, worked out in a box; $a_n$, $L$, and ε each keep one color; the $n$ axis zooms (in steps, from 10 to 2000 terms) to keep $N$ in view | Set ε on a log scale (ε = 10^d, d from −3 to 0) with a slider; choose the sequence in a menu | `sequence` (`one_over_n`, `alternating`, `ratio`, `geometric`), `epsilon`, `terms` | `limit_of_sequence` (definition) |
| `function-limit` (`function_limit.ts`) | The graph of a function near $a$ (an open circle where it is undefined), its limit $L$, the band within ε of $L$, and the band within δ of $a$ for the largest δ that works, with the graph over it in color; the box gives δ | Set ε with a slider; choose the function in a menu | `function` (`quotient`, `sine_ratio`, `cube`), `epsilon` | `limit_of_function` (definition) |
| `eigen-drag` (`eigen_drag.ts`) | Like `kernel-map`: a vector $\vect{v}$ and $A \vect{v}$, with the eigenvector lines of $A$ dashed; on a line, $A \vect{v} = λ \vect{v}$ and the box gives λ | Drag $\vect{v}$ (it snaps onto the eigenvector lines) | `matrix`, `v`, `lines`, `snap` | `eigenvector`, `eigenvalue` (definitions) |
| `geometric-scaling` (`geometric_scaling.ts`) | Two bar charts on one scale: bars of heights $1, x_1, x_1 x_2, \dots$ (blue) and $1, g, g^2, \dots$ for the geometric mean $g$ (orange), an arrow labeled with the ratio from each bar to the next, and beside each chart the cumulative ratio $x_1 \cdots x_n = g^n$; a box works out the product, $g$, and $g^n$ | Drag the tops of the blue bars (the factors snap to `snap`); choose $n$ in a menu | `data`, `range`, `snap`, `max_factor`, `max_n` | `geometric_mean` (definition), `investment_growth` |
| `venn` (`venn.ts`) | A Venn diagram: a rectangle $X$ (not drawn for `disjoint`) with a disk for $A$ (and one for $B$); for an operation (complement, union, intersection, set difference, symmetric difference), the result shaded in blue with its boundary in blue, its set-builder definition in a box, and a verdict saying whether $x$ is in $A$, in $B$, and in the result, or (with `numbers`) numbers in the diagram, blue when they are in the result, and the sets of the numbers in $A$, in $B$, and in the result in the box; for a relation (subset, disjoint), a verdict saying whether $A$ and $B$ have it, with the elements that break it shaded in orange (subset) or dark red (disjoint, with $A$ and $B$ in gray). The verdict, the definition, and the key go in a panel on the right (for `disjoint` alone, the verdict goes below the drawing, at full width, after the lists of the elements of $A$, $B$, and $A \cap B$ if there are `numbers` or `sets`) | Drag $x$ (or the numbers) and the disks; with a list in `show`, choose what to show with buttons | `show` (`complement`, `union`, `intersection`, `difference`, `symmetric-difference`, `subset`, `disjoint`, or a list), `a`, `b` ([x, y, r]), `names`, `point`, `numbers` (each a number or [number, x, y]), `sets` (`a`, `b`, `others`: numbers or words placed in their regions), `drag` (false: nothing to drag) | `complement_of_set`, `set_union`, `set_intersection` (and `disjoint` in its `figures`), `disjoint_sets`, `set_difference`, `subset` (definitions), `sets_123_and_234`, `sets_12_and_34`, `set_1_2_3_minus_set_2_eq_set_1_3` (examples), `sets_apple_and_banana`, `set_1_and_set_1_2`, `set_1_2_and_set_1_2`, `empty_set_and_set_1_2` |
| `disjoint-union` (`disjoint_union.ts`) | Two sets $A$ (dark red) and $B$ (blue) as overlapping disks with their elements as dots (an element of both in violet, also inside its two tagged pairs), each labeled with its elements ($A = \setdef{a, b}$), and below them their disjoint union as two separate disks $\setdef{1} \times A$ and $\setdef{2} \times B$ holding the tagged pairs, so an element of both sets appears twice; $A \cup B$ is written out below $A$ and $B$, and $A \sqcup B$ below its disks (on two lines, then in smaller type, only when it doesn't fit); the canvas's height follows its width, so `aspect` is ignored; a box over the top-left corner says "Drag $a$, $b$, $c$, and $d$"; the pairs slide and fade when $A$ and $B$ change | Drag the elements in and out of $A$ and $B$ | `sets` (`a`, `b`, `others`), `names`, `tags`, `union`, `drag` | `disjoint_union` (definition) |
| `filter-response` (`filter_response.ts`) | Two plots: the gain $\abs{H(f)}$ of a first-order low-pass or high-pass filter, or a second-order band-pass or band-stop filter, against the frequency on a log scale, with a bar at each of the three frequencies of an input signal (1, 4, and 16 Hz) for the amplitude in (outline) and out (blue); below, the input signal and the filter's output; a box works out the gain at each frequency; with `bandwidth`, the half-power band shaded and its width worked out | Set the cutoff (or center) frequency and the width of the band with sliders (log scale); with a list in `type`, choose the filter with buttons | `type` (`low-pass`, `high-pass`, `band-pass`, `band-stop`, or a list), `cutoff`, `width`, `bandwidth`, `fixed` | `filter_signal_processing`, `low_pass_filter`, `band_pass_filter`, `bandwidth_system` (definitions), `low_pass_vs_high_pass_filter`, `band_pass_vs_band_stop_filter` |
| `frequency-plots` (`frequency_plots.ts`) | The frequency response $L(i \omega)$ of an open loop ($1/(s + 1)$, $1/(s^2 + 2 \zeta s + 1)$, $K/(s + 1)^3$, $e^{-s}/(s + 1)$, or $2/(s - 1)$, each with a state-space model) as a Bode plot (magnitude in dB and phase in degrees against $\omega$ on a log scale), a Nyquist plot ($L(i \omega)$ in the complex plane, solid for $\omega > 0$ and dashed for $\omega < 0$, with arrowheads and $-1$ marked; its axes ease to fit the chosen loop and $K$), or both side by side, with the chosen $\omega$ marked in orange on each (and $\omega$ orange in the box); a box works out $L(i \omega)$; with `margins`, the gain margin (dark red) and phase margin (light blue) drawn on both plots and worked out; with `criterion`, $N$, $P$, and $Z$ (with $Z = N + P$) of the Nyquist criterion, one per line; with `polar` (Nyquist plot), $\abs{L(i \omega)}$ (bluish green segment from $0$) and $\angle L(i \omega)$ (yellow arc from the positive real axis, with a darker label), and the value $L(i \omega)$, each labeled with its value, and $-1$ as a violet asterisk named in a key (the critical point) (the settings above in "System" and "Input" groups, no box unless `criterion` or `margins` is also set); with `response` (Bode plot only), beside it the simulated output of the state-space model from rest for the input $\sin(\omega t)$, with the levels $\pm \abs{L(i \omega)}$ and a key; with `state_space`, the model and $C (s I - A)\invs B$ in the box; with `io` (stable loops), below both plots the input and the simulated output from $y(0) = y_0$ (via `drawInputOutput` from `sinusoid_response.ts`), the system buttons in a "System" group, with the gain and delay arrows, the box below | Set $\omega$ with a slider (log scale) or by dragging on the Bode plot or along the Nyquist curve; with `parameter`, set $\zeta$ or $K$; with a list in `system`, choose the loop with buttons; with `io`, drag the output's starting point | `plot` (`bode`, `nyquist`, `both`), `system` (`first-order`, `second-order`, `third-order`, `delay`, `unstable`, or a list), `parameter`, `k`, `zeta`, `omega`, `margins`, `criterion`, `bode_criterion` (the box compares $\abs{L(i \omega_p)}$ with $1$ and says whether the closed loop is stable), `polar`, `response`, `state_space`, `name` (the letter, default `L`), `io`, `y0` | `frequency_response`, `bode_plot`, `nyquist_plot` (definitions), `bode_plot_vs_nyquist_plot` |
| `matched-filter` (`matched_filter.ts`) | A pulse (a 7-chip Barker code or a rectangular pulse) and correlation: its autocorrelation (`auto`) or its cross-correlation with a noisy delayed copy (`cross`), with the shifted copy over the pulse, their product shaded, and the correlation as a function of τ below; or (`matched`) the pulse, a received signal with the pulse delayed by $d$ in noise, and the matched filter's output, peaking near $t = d + T$ | Set τ, the delay $d$, and the noise level σ with sliders; draw new noise with a button | `mode` (`auto`, `cross`, `matched`), `pulse` (`barker`, `rect`), `delay`, `noise`, `tau`, `fixed` | `autocorrelation`, `cross_correlation`, `matched_filter` (definitions), `the_rectangular_pulse_s_t_eq_1_for_0_leq_t_lt_1`, `the_7_chip_barker_code` |
| `extremum-seeking` (`extremum_seeking.ts`) | Animated: an extremum seeking controller with a dither finding the maximizer of a map $J$ that it does not know: the graph of $J$ (dashed, labeled as unknown), the measured point $(\theta, y)$ with a fading trail, and the estimate $\hat{\theta}$ on the axis; below, $\hat{\theta}$ and $\theta$ over the last 20 seconds; the update law in a box | Set the dither's amplitude $a$ and the gain $k$ with sliders; restart $\hat{\theta}$ from its start with a button, or from a place clicked in the top plot; pause | `start`, `a`, `k` | `extremum_seeking_control` (definition) |
| `zeta` (`zeta.ts`) | The curve $\zeta(\tfrac{1}{2} + i t)$ in the complex plane for $0 \leq t \leq$ `t_max` (computed by Borwein's algorithm), drawn up to the current $t$, with the nontrivial zeros passed so far listed in a box and $0$ marked | Set $t$ with a slider (it snaps onto the zeros) | `t`, `t_max` | `riemann_zeta_function` (definition) |
| `interpolation` (`interpolation.ts`) | Data points measured from a quantity, its true values (dashed), a function $f$ fitted to the data (the polynomial through the points, or the broken line), the range of the data shaded, and a point $x$ with the estimate $f(x)$, the true value, and the error between them; a verdict says whether estimating at $x$ is interpolation or extrapolation, and a box works out the estimate, the true value, and the error | Drag $x$ along the horizontal axis | `x`, `fit` (`polynomial` or `linear`) | `interpolation`, `extrapolation` (definitions), `interpolation_vs_extrapolation` |
| `local-extremum` (`local_extremum.ts`) | The graph of $f(x) = x^4 - 4x^2 + x$, a point $c$ with $f(c)$ dashed across the plot, and the interval $(c - \delta, c + \delta)$ shaded and drawn as an open interval along the bottom; over the interval, the graph is blue where $f(x)$ is on the side of $f(c)$ that a local minimum (or maximum) asks for and orange where it isn't (with a dot at an $x$ that fails, which moves smoothly as $\delta$ changes); a box gives $c$, $f(c)$, and $\delta$, and a sentence says whether this $\delta$ works, which do, and so whether $f(c)$ is a local or global extremum | Drag $c$ along the graph (it snaps to the critical points); set $\delta$ with a slider or by dragging the ends of the interval; choose to check for a local minimum or maximum with buttons | `c` (a number, or `local_min`, `local_max`, `global_min`), `check` (`min`, `max`), `delta` | `extremum` (definition, undergraduate), `the_value_minus_5_44_of_f_x_eq_x_4_minus_4_x_2_plus_x_at_x_eq_minus_1_47` (and the other two values of this f) |
| `tracking-rendezvous` (`tracking_rendezvous.ts`) | Animated: a target moving along a curved path, a vehicle that tracks it by feedback on its error (blue), a vehicle that meets it with its velocity at a final time $t_f$ on the least-effort cubic path and then moves with it (orange), and a vehicle that reaches its position at $t_f$ at any velocity and coasts on (green), with velocity arrows; below, the distance from each vehicle to the target over time, with $t_f$ marked | Pause and play | `show` (a list of `tracking`, `rendezvous`, `interception`; default tracking and rendezvous), `t_f` | `tracking_vs_rendezvous`, `interception_vs_rendezvous`, `interception` |
| `prime-sieve` (`prime_sieve.ts`) | The sieve of Eratosthenes on the numbers from 1 to $n$, ten to a row: the multiples of each sieving prime crossed out in that prime's color, the primes found filled in blue, and a line saying what the step did | Take the steps with a slider; point at a number to see its prime factorization | `n`, `step` | `prime_number` (definition) |
| `fraction-quotient` (`fraction_quotient.ts`) | Two number lines: the fraction $a/b$ as $a$ parts of width $1/b$, and the reduced fraction (labeled "reduced"; the same fraction when $a/b$ is already in lowest terms) reaching the same point; each row labels its part width below the first part and the number of parts ($\times a$) above them; a dashed line at the quotient; a box above the drawing works out the reduction and $a \div b$ (with the long-division decimal and the division with remainder), and a conclusion box below it | Set the numerator $a$ and the denominator $b$ with sliders above the drawing | `a`, `b`, `max_a`, `max_b` | `quotient_vs_fraction`, `quotient` (definition) |
| `fraction-value` (`fraction_value.ts`) | Two number lines: a bar of length $a$, and $b$ bars of length $c = a/b$ end to end (each named $c$ above it, a brace under them all with $\times b$), both ending at $a$; a box above works out $c = a \div b$, and a box below checks $c \, b = a$ | Set the numerator $a$ and the denominator $b$ with sliders above the drawing | `a`, `b`, `max_a`, `max_b` | `fraction` (definition, high school) |
| `fourier-spectrum` (`fourier_spectrum.ts`) | Two stacked plots: a pulse train of period $T$ with a partial sum of its Fourier series over it, and below, the coefficients $T c_n$ as vertical lines at $n \omega_0$ under the dashed Fourier transform of one pulse; or one pulse and its Fourier transform as a curve | Choose repeating pulses or one pulse (`show: both`); set $T$ and the number of terms $N$ | `show` (`series`, `transform`, `both`), `period`, `terms` | `fourier_transform_vs_fourier_series`, `fourier_series` (definition) |
| `gamma-function` (`gamma_function.ts`) | The graph of $\Gamma$ in pieces between its poles $0, -1, -2, \dots$ (dashed), the factorials $0!, \dots, 4!$ as dots at $(n + 1, n!)$, the points $(x, \Gamma(x))$ and $(x + 1, \Gamma(x + 1))$ joined by an arrow labeled $\times x$; a box works out $\Gamma(x + 1) = x \, \Gamma(x)$ and, at whole numbers, $\Gamma(n) = (n - 1)!$ | Drag $x$ along the axis (it snaps to halves and stays off the poles) | `x` | `gamma_function_vs_factorial`, `gamma_function` (definition) |
| `laurent-fourier` (`laurent_fourier.ts`) | The complex plane with the poles of $1/((z - 1/2)(2 - z))$, the annulus where its Laurent series about $0$ converges, and a circle $\abs{z} = \rho$; beside it, the Fourier coefficients $c_n = a_n \rho^n$ on the circle as vertical lines; a box gives $a_n$ and $c_n$ | Drag the circle to change $\rho$ | `rho` | `fourier_series_vs_laurent_series`, `laurent_series` (definition), `f_z_eq_1_over_z_minus_one_half_times_2_minus_z` |
| `pfaffian-constraint` (`pfaffian_constraint.ts`) | A configuration $q$ in the plane, the allowed velocities $\dot{q}$ as a double arrow, and per constraint: the line $x + y = 1$ (a linear constraint on $q$), or the field of allowed directions with the row $A(q)$ as an arrow and the dashed level curve through $q$ (Pfaffian constraints $x \dot{x} + y \dot{y} = 0$ and $\dot{x} + \dot{y} = 0$); a box writes the constraint at $q$ | Choose the constraint; drag $q$ | `show` (`linear`, `circle`, `slope`, or a list), `q` | `pfaffian_constraint_vs_linear_constraint`, `pfaffian_constraint` (definition) |
| `transfer-properness` (`transfer_properness.ts`) | From the top down: the transfer functions as buttons under the heading "System"; a transfer function's Bode magnitude plot (with its limit as $\omega \to \infty$) or Nyquist plot (with the closed right half-plane shaded and the parts left of it in orange); and a box below the plot with the calculations ($\deg(b)$, $\deg(a)$, and $\lim_{s \to \infty} G(s)$) followed by the conclusion: whether $G$ is strictly proper, biproper, proper, or positive real, and why | Choose the transfer function from a list of presets | `systems` (preset names such as `1/(s+1)`, `1/(s+1)^3`, `(s+2)/(s+1)`, `s+1`, `1/s`), `plot` (`bode`, `nyquist`), `checks` (`strictly-proper`, `biproper`, `proper`, `positive-real`, or `[]` for none), `slope` (Bode plot only: the high-frequency asymptote, dashed and labeled with its slope $-20 r$ dB per decade, and $r$ and the slope in the box) | `proper_vs_biproper_vs_strictly_proper_transfer_function`, `proper_transfer_function_vs_positive_real_transfer_function`, `proper_transfer_function`, `strictly_proper_transfer_function`, `biproper_transfer_function`, `relative_degree` (definitions) |
| `hyperplane` (`hyperplane.ts`) | The hyperplane $H = \setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$ in the plane, its normal vector $\vect{a}$ and a point $\vect{x}$ (labeled $\vect{x} \in H$ or $\vect{x} \notin H$) as arrows from the origin; the settings above the plot show $\vect{a}$ and $b$, and below them $H$ as a set with these values; a box below the plot works out $\ip{\vect{a}}{\vect{x}}$ as a row vector times a column vector, compares it with $b$, says whether $\vect{x} \in H$ (the box is blue if so, and gray if not), and warns if $\vect{a} = \vect{0}$ | Set $b$ with a slider; drag $\vect{a}$ and $\vect{x}$ ($\vect{x}$ snaps onto $H$ when near it, and $\vect{a}$ snaps to $\vect{0}$) | `a`, `b`, `x`, `range` | `hyperplane` (definition) |
| `hyperbolic-equilibrium` (`hyperbolic_equilibrium.ts`) | The phase plane of a differential equation in $\reals^2$ with an equilibrium at $\vect{0}$ (field arrows and trajectories), or the orbits of a map with a fixed point at $\vect{0}$ (iterates joined by dotted arrows); dashed eigenvector lines through the equilibrium labeled with their eigenvalues; a box gives the system, its Jacobian at the equilibrium, the eigenvalues, and the test $\operatorname{Re} \lambda \neq 0$ (flows) or $\abs{\lambda} \neq 1$ (maps) | Choose a hyperbolic or a non-hyperbolic equilibrium with buttons and an example from a menu (flows: saddle, sink, source, spiral sink, nonlinear saddle, pendulum; center, slow spirals, saddle-node, slow sink, line of equilibria; maps: saddle, sink, spiral sink, flipping saddle, nonlinear saddle; rotation, slow sink, slow source, shear); drag the starts of the solutions or orbits | `time` (`continuous`, `discrete`), `kind` (`hyperbolic`, `nonhyperbolic`: the kind shown first), `system` (an example's id, such as `spiral-sink`) | `hyperbolic_equilibrium`, `hyperbolic_fixed_point` (definitions) |
| `matrix-function` (`matrix_function.ts`) | The graphs of the entries of a matrix function $A(t)$ given by formulas (entries with the same formula share a graph), for a $2 \times 2$ matrix its real eigenvalues as dashed curves, and a vertical line at the chosen $t$; a box shows $A(t)$ as an array, each entry in the color of its graph, and the eigenvalues; a key names the graphs | Set $t$ with a slider, or by pressing or dragging on the plot | `t`, `y`, `matrix` (formulas in $t$), `tex` (the entries as TeX, for the key), `graph` (the entries to graph, as [row, column] from 0), `name`, `at` (the $t$ shown first), `eigenvalues` (false: none) | `isospectral_matrix_function` (definition), `a_t_eq_0_t_0_0` |
| `legendre-transform` (`legendre.ts`) | Side by side: the graph of a convex function $f$ ($x^2$, $e^x$, or $x^4/4$) with the tangent line of slope $p$, whose intercept $-f^{\ast}(p)$ is marked on the vertical axis; and the graph of $f^{\ast}$ with the point $(p, f^{\ast}(p))$; a box works out $x$ with $f^{\prime}(x) = p$ and $f^{\ast}(p) = p x - f(x)$ | Choose $f$ from a menu; set $p$ with a slider; drag the point of tangency along the graph of $f$ or the point along the graph of $f^{\ast}$ | `function` (`square`, `exp`, `quartic`), `p` | `legendre_transform` (definition) |
| `symmetric-function` (`symmetric_function.ts`) | The graph of a function $f$ with the points $(x, f(x))$ and $(-x, f(-x))$ on it, and, dashed, the graph reflected across the vertical axis, $y = f(-x)$ (even), or turned half a turn about the origin, $y = -f(-x)$ (odd), with the point $(x, f(x))$ moved the same way; a box works out $f(x)$ and $f(-x)$ and compares them (or says that $-x$ is not in the domain) | Choose a function that is even (or odd) or one that isn't with buttons, and an example from a menu (even: $x^2$, $\cos x$, $\abs{x}$, $x^4 - 2 x^2$, $e^{-x^2}$; not even: $x^3$, $x^2 + x$, $e^x$, $(x - 1)^2$, $x^2$ on $[-1, 2]$; odd: $x^3$, $\sin x$, $x$, $x \abs{x}$, $x^3 - 3 x$; not odd: $x^2$, $x^3 + 1$, $e^x$, $x^3$ on $[-1, 2]$); drag either point along the graph (the other follows) | `kind` (`even`, `odd`), `example` (an example's id, such as `cos`), `x` | `even_function` (definition) |
| `convex-set` (`convex_set.ts`) | A polygon $C$, two points $x$ and $y$ of $C$, and the segment between them, blue where it is in $C$ and orange (dashed) where it leaves $C$; a verdict says whether $C$ is convex and, if it isn't, whether this segment shows it; with `lambda`, the point $\lambda x + (1 - \lambda) y$, worked out in a box with whether it is in $C$ | Drag $x$ and $y$ (they stay in $C$); drag the corners of $C$ to reshape it (its sides never cross); with `lambda`, set $\lambda$ with a slider or drag the point along the segment | `corners`, `x`, `y`, `lambda`, `value` | `convex_set` (definition) |
| `convex-combination` (`convex_combination.ts`) | Three vectors $\vect{x}_1, \vect{x}_2, \vect{x}_3$ in the plane and their convex combination $\vect{y} = \theta_1 \vect{x}_1 + \theta_2 \vect{x}_2 + \theta_3 \vect{x}_3$, with the triangle of all convex combinations shaded and named in a key; each $\theta_i$, its slider, and $\vect{x}_i$ share a color; a box works out $\vect{y}$ with the vectors as columns, and the sum of the weights is under the sliders | Set $\theta_1$, $\theta_2$, $\theta_3$ with sliders (they stay nonnegative and add up to 1: a slider takes its change from the slider moved longest ago); drag $\vect{y}$ within the triangle; drag the vectors (they snap to whole numbers) | `points`, `theta` | `convex_combination` (definition) |
| `sinusoid-response` (`sinusoid_response.ts`) | Two plots on one scale: an input switched on at $t = 0$ and shifted so that its marked crest is at the same time (midway through the steady state) for every frequency, and the output of a system with a gain and phase that are the same at every frequency, from $y(0) = y_0 A$ (so the transient scales with $A$), with the transient shaded, the amplitudes dashed, an arrow from the input's amplitude to the output's for the gain, and an arrow between matching crests for the delay ("advance" for a positive phase); the arrows are labeled with their values; a box gives $f_{\text{in}} = f_{\text{out}}$, the period, and the phase | Set the gain and the phase (under "System") and $f$ and $A$ (under "Input") with sliders above the plots; drag the output's starting point; the box is below the plots | `f`, `A`, `gain`, `phase`, `tau`, `y0`, `fixed_input` (no input sliders) | `frequency_response` (definition, high school) |
| `integral-transform` (`integral_transform.ts`; its math is in `integral_transform_math.ts`) | Three plots, one above the other: a function $f$ split into the parts A, B, and C; $f$ times the kernel of the Weierstrass transform, of the convolution with a chosen function $g$, or of the Laplace transform (real $s$), with the area up to $b$ filled in; and the output as a stack of three layers, one for each part of $f$, with a column at the chosen $x$ that climbs through the layers as $b$ increases; a box below the plots writes the integral up to $b$, with $x$ and the kernel substituted, and its value, or a warning where the Laplace transform diverges | Choose $f$ from buttons (three blocks, a step, an exponential, a bell curve, or a wave) and, for the convolution, choose $g$ ($e^{-t}$ for $t \geq 0$, $1$ on $[0, 1]$, or $e^{-t^2}$); drag the heights and the edges of the blocks, or the edges between the parts of another function; drag $x$ (or $t$, or $s$), which starts a sweep of $b$ across the axis and to $\infty$; drag $b$; sweep and pause with a button | `transform` (`weierstrass`, `convolution`, `laplace`), `fn` (`blocks`, `step`, `decay`, `bell`, `wave`), `g` (`decay`, `box`, `bell`; only for `convolution`), `at` | `weierstrass_transform`, `convolution`, `laplace_transform` (definitions) |
| `logistic-regression` (`logistic_regression.ts`) | Like `regression`: data points with outcomes $0$ and $1$, the logistic curve $p(x)$ fitted by maximum likelihood; a box gives the fitted numbers and the probability (or likelihood) of the observed outcomes, in the definition's words; when the 0s and 1s are separated, the step that steeper curves approach, and the box says that no fit exists; optionally the line $p = 1/2$ and where the curve crosses it | Drag the points left and right, or up and down between $0$ and $1$; move the numbers away from the best fit with sliders below the plot, which spring back when released (the best fit stays, dashed) | `points`, `notation` (`ab`, `beta`), `threshold` | `logistic_regression` (definition) |
| `poisson-arrivals` (`poisson_arrivals.ts`) | Animated: events of a Poisson process with rate $\lambda$ flowing as dots along a pipe cut into bins of width $w$, each with its count; as bins leave the pipe, a histogram of the fraction of bins with each count $k$ fills in beside the Poisson probabilities with mean $\lambda w$; a box gives $\lambda w$ and the number of bins counted | Set $\lambda$ and $w$ with sliders (the counting starts over); pause; count 100 more bins at once | `lambda`, `w` | `poisson_distribution` (definition, high school) |
| `nyquist-criterion` (`nyquist_criterion.ts`) | The Nyquist plot of a loop $L(s)$ with the chosen $P$ (poles of $L$ in the right half-plane) and $N$ (clockwise encirclements of $-1$), one loop for each pair: solid for $\omega > 0$, dashed for $\omega < 0$, with arrowheads, and $-1$ as a violet asterisk named in a key; a box below gives $L(s)$ and $Z = N + P$ with the conclusion (stable if and only if $Z = 0$) | Choose $P$ (0 to 2) and $N$ (−2 to 2) with buttons above the plot; an $N$ with no loop for the chosen $P$ (so that $Z$ would be negative or above 2) is grayed out; "Trace the curve" runs a point along the plot from $\omega = -\infty$ to $\infty$ with the segment from $-1$ to it (orange), and the panel counts the segment's clockwise turns so far, which end at $N$ | `p`, `n` | `nyquist_criterion` (definitions) |
| `rational-pairs` (`rational_pairs.ts`) | The pairs $(p, q)$ of integers with $q \neq 0$ as dots on a grid (no dots in the row $q = 0$), the pairs equivalent to $(p, q)$ in blue on a faint line through $0$, named in a key, and a box below with $p s$, $q r$, and whether $(p, q) \sim (r, s)$ | Drag $(p, q)$ (blue) and $(r, s)$ (orange), which snap to the dots | `p`, `r`, `range` | `rational_number` (definitions) |
| `random-sample` (`random_sample.ts`) | With `view: population`, a population of 300 dots with a random sample of size $n$ in blue and a box with the chance $n/300$ that each member is chosen; with `view: distribution`, the density of a normal, uniform, or exponential distribution, a sample's values as dots below the axis and their histogram, and a box with $X_1, X_2, X_3, \dots$ | Set $n$ with a slider and draw a new sample with a button (a larger $n$ adds members, a smaller one drops the last); with `view: population`, choose whether the sample comes from the whole population or from the 100 members of one corner only (outlined, dashed; the box then gives the chance $n/100$ in the corner and $0$ outside it); with `view: distribution`, choose the distribution with buttons | `view`, `n`, `from` (`whole`, `corner`) | `random_sample` (definitions) |
| `electric-current` (`electric_current.ts`) | Animated: charges (dots of $0.5$ C) moving along a wire through a cross-section (dashed, violet), an arrow for the direction of the current $I$ (dark red), and a box below that counts the charge $Q$ that has passed in the time $t$ and works out $I = Q/t$ | Choose positive charges (moving with the current) or electrons (moving against it) with buttons, and set the speed with a slider (each starts the count over); pause | `carriers` (`positive`, `electrons`), `speed` | `electric_current` (definitions) |
| `circuit-voltage` (`circuit_voltage.ts`) | A 9 V battery driving a 100 Ω and a 200 Ω resistor in series, as a loop of wires, two points $a$ (dark) and $b$ (dark red) on the wires, and a box below with the charge $q = 2$ C moved from $a$ to $b$, the change $\Delta U$ in its energy, and $V = \Delta U / q$ | Drag $a$ and $b$ along the wires | `a`, `b` | `voltage` (definitions) |

**Figures with no drawing** (the ones that work out what the reader types) build on `worked.ts` (a box in place of the canvas, blocks of TeX lines lined up on their "=" signs, and a note for what is undefined or mistyped) and do their arithmetic exactly with `exact.ts` (fractions, written as integers, short decimals, or fractions followed by "≈" and a rounded value).

**Adding a widget:** Write it in `assets/ts/src/figures/<name>.ts` (an animated widget can use `addAnimation` from `animation.ts`, which adds the pause button and stops while the figure is off screen), starting with a comment that describes the drawing and lists its params; register it in `WIDGETS`; add unit tests for its calculations in `assets/ts/test/`; and add a row to the table above.
Prefer adding a param to an existing widget when the drawing is close to one it already makes.

## LaTeX Macros

## Pages

## Posts

## Publications

## UAW 4811 Contracts

There are two collections that contain the articles for the bargaining agreements between UAW 4811 and the University of California.

### ASE 2022-2025 Contract

### GSR 2022-2025 Contract

## Writing Tips
