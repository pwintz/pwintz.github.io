# Definition Levels

This document describes the reader at each level of the Dictionary of Fine Distinctions and what a definition, an example, or a distinction may assume at that level.
The levels are listed in `_data/definition_levels.yml`; the file format is in [README.md](README.md).

<!--
OUTLINE: the user writes this document.
Each level has the same five questions.
"Recorded so far" lists rules already written down elsewhere (README, Claude's memory notes, the user's earlier edits), for reference.
Delete the "Recorded so far" lists and this comment once the answers are written.
-->

## Rules for every level

Recorded so far:
- Levels of one definition must agree wherever they both apply; a higher level may be more rigorous or more general, but must not contradict a lower level (Definitions Style Guide "Levels of one definition agree").
- A `caveat` explains where a simpler definition breaks down (README "Definitions").
- Two levels must not have identical text; drop the redundant level rather than pad it (edit to `proposition.md`, 2026-11-08).
- Drop a level rather than keep a vague one (edit to `group.md`, 2026-11-08: "it is tricky to say things clearly without having too much notation or terminology").
- When a lower level is worth adding, and when to leave it out: Definitions Style Guide "Leave out a level that would be vague" (from the user's note on `limsup.md`, 2026-12-27).
- An example's `level` is the lowest level at which the example itself and its verdicts are appropriate: $\mathbb{Q}$ is a high-school example even in a table with graduate terms, but the Cantor function is not elementary (Examples Style Guide "Choose the level from the example itself").
- **Open conflict:** the README's "Definition vs. properties vs. examples" says that particular instances belong in example files, but the memory note `examples-only-at-low-levels` (2026-11-15) allows inline examples at elementary and, less often, high-school levels. Settle it in the sections below, then update whichever source disagrees.

TODO

## Elementary

TODO
- What may the reader be assumed to know?
- What notation and terms can appear without a link or explanation?
- How rigorous should the text be (intuitive, exact but informal, formal)?
- Are inline examples, analogies, and figures allowed?
- When should the level be left out rather than written vaguely?

Recorded so far:
- Inline examples help when the formal concept exceeds what the reader can handle (memory `examples-only-at-low-levels`).
- No "Consider …" setup sentence; state existence first ("for every number $a$, there is another number $-a$ such that …"), then name the object (edit to `inverse_element.md`, 2026-11-08).
- The Cantor function is not elementary (Examples Style Guide "Choose the level from the example itself").

## High school

TODO
- What may the reader be assumed to know?
- What notation and terms can appear without a link or explanation?
- How rigorous should the text be (intuitive, exact but informal, formal)?
- Are inline examples, analogies, and figures allowed?
- When should the level be left out rather than written vaguely?

Recorded so far:
- Inline examples are allowed, "to a lesser extent" than at the elementary level (memory `examples-only-at-low-levels`).
- $\mathbb{Q}$ is a high-school example (Examples Style Guide "Choose the level from the example itself").
- A high-school level was dropped from `group.md` because it could not be said clearly without too much notation or terminology.

## Undergraduate

TODO
- What may the reader be assumed to know?
- What notation and terms can appear without a link or explanation?
- How rigorous should the text be (intuitive, exact but informal, formal)?
- Are inline examples, analogies, and figures allowed?
- When should the level be left out rather than written vaguely?

Recorded so far:
- No inline examples; the formal definition stands alone, and instances go in example files (memory `examples-only-at-low-levels`).

## Graduate

TODO
- What may the reader be assumed to know?
- What notation and terms can appear without a link or explanation?
- How rigorous should the text be (intuitive, exact but informal, formal)?
- Are inline examples, analogies, and figures allowed?
- When should the level be left out rather than written vaguely?

Recorded so far:
- No inline examples (memory `examples-only-at-low-levels`).
- Levels often name a `context` (e.g., "discrete-time nonlinear systems with noise" in `unscented_kalman_filter.md`).
