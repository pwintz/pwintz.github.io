---
name: new-draft
description: Create the skeleton of a new dictionary definition, example, or distinction for the user to write: metadata filled in, prose left as TODO. Use when the user runs /new-draft or asks for a new dictionary page that they will write themselves.
argument-hint: "<definition|example|distinction> <term or title>"
---

# New draft

The user writes the prose; you set up everything else.

## 1. Check first
- Search `collections/_definitions`, `_examples`, `_distinctions` for an existing page on the term (also synonyms). If one exists, say so and suggest `/revise` instead.
- For a definition, search the user's Anki cards as references (memory note `anki-cards-as-dictionary-references`) and mention relevant cards in the reply; do not copy them into the file.

## 2. Create the file
Follow the schema in `collections/README.md` and the slug conventions of nearby files in the same collection.
Fill in the **metadata values**, not just the keys:
- All kinds: `published: false`.
- Definition: `title` (Title Case), `term` (plain text), `applies_to`, `synonyms`, `antonyms` (and add the reverse antonym on the other page), the level keys (ask which levels if the user did not say), each level's `context` string where it helps, and a figure `widget` only if one in the README "### Figures" catalog fits.
- Example: `title` (sentence case, self-contained), `level` (per `collections/LEVELS.md`), `is`/`is_not` with slugs of existing definitions (bracketed, one per line when 2+), `values` keys, `definition` if the example is itself a term, `detail` for a large object.
- Distinction: `title`, `kind`, `areas`, `terms`, `examples` (existing example slugs that fit), `see_also`.

Leave every piece of **prose** as a TODO: `background` (definitions only, when the README's "Background" rule says the term needs one; ask if unsure), level `text`, `caveat`, properties, notes, `description`, `why` entries, `values` values that need explanation, `summary`, captions, alt text.
Use the code-style forms (`text: |-`, `- |-`):

```yaml
    text: |-
      TODO
properties:
  - |-
    TODO
```

You may add one TODO line listing related existing pages worth linking.

## 3. Reply
List the metadata values you filled in (one line each) so the user can correct them, and the file path.
Then stop: the user writes, and later runs `/draft-feedback <file>`.
