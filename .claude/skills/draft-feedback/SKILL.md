---
name: draft-feedback
description: Review the user's own draft of a dictionary definition, example, or distinction (or LEVELS.md) and refine it with them one suggestion at a time. Use when the user runs /draft-feedback, or asks to check, review, or give feedback on prose they wrote for the dictionary.
argument-hint: "<file>[#start-end]"
---

# Draft feedback

The user writes dictionary prose in their own words; your job is to find what is wrong with it and help them fix it, **not** to rewrite it.
Keep their voice, sentence order, and choices wherever they are not a problem.

## Scope
- Argument `<file>#a-b`: review lines a–b. Argument `<file>`: review the IDE selection if there is one in that file, otherwise the whole file.
- No argument: use the file the IDE selection is in.

## 1. Read
- The draft, the rest of the file (other levels, properties, notes), and the dictionary pages it links to or that it must agree with.
- `collections/LEVELS.md` (what each level's reader knows), `code-style.md` and `writing-style.md` in this folder, and the memory note `user-wording-edits`.
- If the file is tracked in git and the draft region differs from `HEAD`, read the `HEAD` version too (`git show HEAD:<path>`): this is a revision (see step 2, "Dropped").

## 2. Check
Check every part of the draft: background (against the README's "Background" rule), level text, context, caveat, properties, notes, captions, alt text, example titles, descriptions, verdicts, values, whys, distinction summaries.
Give each problem one label:

- **Incorrect**: false; a needed hypothesis is missing; a verdict or value is wrong; levels disagree.
- **Imprecise**: true but loose: a missing or ambiguous quantifier, domain, or condition; an everyday word used where its technical sense differs.
- **Vague**: says nothing a reader could check or use ("behaves nicely", "carefully chosen").
- **Unclear**: correct but hard to parse: ambiguous reference, bad ordering, tangled sentence.
- **Level**: too advanced or too elementary for its level per `collections/LEVELS.md`.
- **Writing style**: a rule in `writing-style.md`.
- **Optional**: polish that is a matter of taste. Use sparingly.
- **Code style**: a rule in `code-style.md`.

Also collect, separately:
- **Questions**: missing parts (a property with no linked example, a level that could be added, a figure that would help). Never draft their text.
- **Dropped** (revisions only): points, conditions, or links that the `HEAD` version had and the new draft lacks.

Say nothing about sentences that are fine.
Do the math: verify claims, verdicts, and values yourself rather than trusting the draft or the old version.

## 3. Report the count
Reply with one line, e.g. "7 suggestions (2 incorrect, 1 vague, 4 style), 1 dropped point, 2 questions."
Do not list the items in the reply.

## 4. Ask one at a time
Ask about each item with AskUserQuestion, **one item per call**, in this order: Incorrect → Imprecise → Vague → Unclear → Level → Writing style → Optional → Dropped → Questions → Code style.
Each question stands on its own (the user may see only the dialog):
- the label and location (level/property and line),
- **yours:** the exact phrase,
- **suggested:** the smallest change that fixes it, as close to the user's wording as possible,
- **why:** one line, or the rule name.

Options: **Apply suggested** and **Keep mine** (the user can pick "Other" to give their own wording or a comment). For Dropped items: keep it in the text / move it to a property or example / let it go. For Questions: options that fit the question.

**Code style** is the one exception: these fixes leave the rendered page unchanged, so ask once, "Apply all N code-style fixes?", listing them in the question. If the user picks "Other", follow what they say.

## 5. Apply as you go
After each answer, edit exactly that change in the file, nothing more, then ask the next item.
Never edit the file before the user answers. If an answer changes a later item, adjust or drop that item.
For a new page, finish by running `python3 scripts/link_dictionary_terms.py <file>` and asking (one at a time) about wrong-sense links.

## 6. Learn
Append to the memory note `user-wording-edits`: each suggestion the user rejected (with their reason, if given) and each "Other" rewording, as before → after with the apparent rule.
When a rule recurs, create or update its memory note and add or fix its line in the matching checklist (`writing-style.md` or `code-style.md`).
