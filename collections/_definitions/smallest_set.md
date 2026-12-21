---
published: false
title: Smallest Set
term: smallest set
applies_to: sets with a property
synonyms: [least set]
levels:
  high-school:
    text: |-
      Consider a property that a set can have, such as being a [convex set](/dictionary/definitions/convex-set) that contains some points.
      The _smallest set_ with the property is a set that has the property and that is a [subset](/dictionary/definitions/subset) of every set with the property.
  undergraduate:
    text: |-
      Consider a [collection](/dictionary/definitions/collection) $\mathcal{C}$ of sets.
      The _smallest set_ in $\mathcal{C}$ is a set $A \in \mathcal{C}$ such that

      $$A \subseteq B \quad \text{for every } B \in \mathcal{C}.$$
properties:
  - |-
    A collection of sets has at most one smallest set.
  - |-
    If the [intersection](/dictionary/definitions/set-intersection) of all sets in $\mathcal{C}$ is in $\mathcal{C}$, then the intersection is the smallest set in $\mathcal{C}$.
  - |-
    The smallest set in $\mathcal{C}$ is the minimum of $\mathcal{C}$ ordered by $\subseteq$.
---
### Common Uses

Many sets made from a set $S$ are the smallest sets with a property:

- The [convex hull](/dictionary/definitions/convex-hull) of $S$ is the smallest [convex set](/dictionary/definitions/convex-set) that contains $S$.
- The [closure](/dictionary/definitions/closure) of $S$ is the smallest [closed set](/dictionary/definitions/closed-set) that contains $S$.
- The [span](/dictionary/definitions/span) of $S$ is the smallest subspace that contains $S$.

### Smallest and Minimal Sets

A smallest set is a [subset](/dictionary/definitions/subset) of every set with the property.
A [minimal](/dictionary/definitions/minimal-element) set with the property has no [proper subset](/dictionary/definitions/proper-subset) with the property, but it need not be a subset of the other sets with the property.
For example, among the sets of [integers](/dictionary/definitions/integer) with exactly one element, every set is minimal, but none is smallest.

See [Largest Set](/dictionary/definitions/largest-set).
