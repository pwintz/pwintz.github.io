---
published: false
layout: single
permalink: /style-guide/distinctions/
title: Distinctions Style Guide
excerpt: "How distinctions in the Dictionary of Fine Distinctions are written: the order of ideas in the summary, and how the relation between the terms is stated."
toc: true
---

This page collects the rules for writing distinctions in the [Dictionary of Fine Distinctions](/dictionary/).
The file format of a distinction (its fields and how they are rendered) is described in `collections/README.md`.
For the terms that a distinction compares, see the [Definitions Style Guide](/style-guide/definitions/), and for its examples, see the [Examples Style Guide](/style-guide/examples/).

## Summary

### Choose how the summary starts

The start of the summary depends on how the terms are related:

| How the terms are related | How the summary starts | Example |
|---|---|---|
| A term generalizes a familiar concept to a setting where the familiar description does not work | [With the concept that the reader knows](#start-with-the-concept-that-the-reader-knows) | Compactness in $\reals^n$ and in topological spaces |
| A term adds a condition to another term, in the same setting | With the term that has fewer conditions, followed by the added condition | Continuous and uniformly continuous |
| No term is more basic than the others | With what the terms have in common | Union and disjoint union |
| One term has rival definitions, or several terms have the same meaning | With the shared term or meaning, followed by what the authors disagree about or how the usage differs | Whether the natural numbers include $0$ |

The page's `kind` does not settle the choice.
For example, a `hierarchy` can generalize a familiar concept to a new setting, or add a condition in the same setting.

### Start with the concept that the reader knows

Use this approach if both of the following are true:

- The reader probably already knows one of the concepts, in a specific setting (such as $\reals^n$, finite sets, or real numbers).
- Another term on the page extends that concept to a more general setting, where the familiar description has no meaning or is no longer correct.

To check the second condition, try to complete the sentence "This description does not work in general, because …."
If you cannot complete the sentence, there is no obstacle to describe, so use another row of the table above.

For example, use this approach for the dot product and inner products: the formula $x_1 y_1 + \dots + x_n y_n$ needs coordinates, but the vectors in a general vector space, such as functions, do not come with coordinates.
Do not use it for continuous and uniformly continuous functions: both terms make sense for the same functions, and uniform continuity is a stronger condition.

Start the summary with the most basic concept, in the setting where the reader probably first met it.
Then move to the more general or abstract concepts, one step at a time.

1. **Familiar case:** state the basic concept in its familiar setting, and name the setting ("In $\reals^n$, …").
2. **Obstacle:** say what stops the basic concept from working in a more general setting.
3. **Generalization:** say what replaces the part that stopped working, and how the general concept relates to the familiar case.
4. **Other terms:** describe each remaining term by how it differs from a concept that the summary has already described.

For example, the summary of the types of compactness could start as follows:

> In $\reals^n$, a set is compact if and only if it is closed and bounded.
> A general topological space has no distance, so "bounded" has no meaning there.
> Instead, a set in a topological space is called compact if every open cover of the set has a finite subcover.
> In $\reals^n$, this condition is equivalent to being closed and bounded.

While writing the summary:

- State the familiar case only for the setting where it is true.
  "Closed and bounded" is equivalent to compact in $\reals^n$, but not in every metric space.
- List the `terms` in the same order as the summary where possible.

## Relation

The `relation` says how the terms are related, in one line that a reader can take in at a glance, below the summary.

### One relation per line, with its context above it

Each relation states one fact, in symbols, between the terms themselves: "linear subspaces ⊂ affine sets," not "Every linear subspace is an affine set."
If the terms are related in more than one way, or a relation holds only under a condition, write `relation` as a list, and put each condition in the `context` of its relation, which is shown above it.

For example, do not write "Every linear subspace is an affine set, and an affine set is a linear subspace if and only if it contains $\vect{0}$."
Instead, write two relations:

```yaml
relation:
  - context: 'For subsets of a vector space:'
    relation: linear subspaces ⊂ affine sets
  - context: 'For subsets that contain $\vect{0}$:'
    relation: linear subspaces = affine sets
```

- The context starts with a capital letter, names the setting or the condition ("For continuous-time linear systems:"), and ends with a colon.
- The general case comes first, followed by the special cases.
- Leave out the `context` if the relation needs no condition, or if it has the same context as the relation above it.
  If the page has only one relation and it needs no context, write it as a string: `relation: uniformly continuous ⊂ continuous`.
- Join relations into a chain when they form one ("operators ⊂ functions ⊂ relations"), and give each chain its own line when they do not.
- Do not join relations with "and," and do not put a condition after a relation ("… for locally bounded $f$").

### Symbols

| Symbol | Meaning | Example |
|---|---|---|
| ⊂ | Every object of the first kind is of the second kind, but not the reverse | limit cycles ⊂ periodic orbits |
| ⊆ | One set contains another, and the two may be equal | interior ⊆ relative interior |
| = | The two are the same in this context | controllable = reachable |
| ⇒ | The first property implies the second | uniform convergence ⇒ pointwise convergence |
| ⇔ | Each of the two implies the other | inverse ⇔ converse |

#### Use plural nouns for kinds of objects

A relation such as ⊂ or = between two kinds of objects compares the set of all objects of the first kind with the set of all objects of the second kind, so write the nouns in the plural: "linear subspaces ⊂ affine sets."
The singular, "linear subspace ⊂ affine set," says that one linear subspace is a subset of one affine set, which is a different statement.

Use the singular when each term is one particular set, such as the interior and the relative interior of the same set $S$: "interior ⊆ relative interior."
Adjectives stay as they are: "uniformly continuous ⊂ continuous."

#### Equations and words

If the terms are quantities, use an equation, such as $K^{\circ} = -K^{\ast}$.
Use words only for a fact that these symbols cannot state.
Explanations and other facts go in the summary or the notes.

## Checklist

1. Does the start of the summary match how the terms are related?
2. Is each later term described by how it differs from an earlier one?
3. Does each line of the `relation` state one fact in symbols, with its condition in the `context`?

If the summary starts with a familiar concept:

1. Is the familiar case true in the setting that the summary names?
2. Does the summary say why the familiar description does not work in general?
3. Does the summary say how the general concept relates to the familiar case?
