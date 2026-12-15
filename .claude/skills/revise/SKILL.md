---
name: revise
description: Help the user add to or rewrite part of an existing dictionary definition, example, or distinction in their own words. Use when the user runs /revise, or says they are unhappy with an existing dictionary item and want to rewrite it or add a level, property, note, or verdict to it.
argument-hint: "<file>[#start-end] [what you're unhappy with]"
---

# Revise

The existing text informs the rewrite but will be replaced. The user writes the new prose.

## Adding (a new level, property, note, verdict, or value)
Insert the slots in the right places, like `/new-draft`: fill in metadata values (a level's `context`, a new `is` slug, a `values` key) and leave prose as `TODO` (`|-` blocks).
A definition's `background` (see the README's "Background" rule) is a slot like any other; if the file has a commented-out `# TODO(review)` background drafted by Claude, show it to the user as a starting point.
Reply with what you inserted, then stop.

## Revising (a line range, the IDE selection, or the whole item)
**Do not change the file.** Read the target, the rest of the file, the pages it links to, and `collections/LEVELS.md`.
Reply in chat with three short sections:

1. **Points the old text makes**: one bullet per claim, condition, or link (including links to dictionary pages), so the user can choose what to keep.
2. **Problems with the old text**: the problems the user named, then others you see, one line each, labeled Incorrect / Imprecise / Vague / Unclear / Level / Style as in `/draft-feedback`.
3. **Notation to match**: symbols and variable names that other levels or parts of the item already use, which the new text should agree with.

Do not draft replacement prose, not even as a suggestion.
End by saying: write the new text over the old lines, then run `/draft-feedback <file>#lines`.
That review compares the new text with `HEAD` and asks about each dropped point.
