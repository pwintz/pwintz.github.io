---
published: false
title: Largest Set
term: largest set
applies_to: sets with a property
synonyms: [greatest set]
levels:
  high-school:
    text: |-
      Consider a property that a set can have, such as being an [open set](/dictionary/definitions/open-set) contained in a given set.
      The _largest set_ with the property is a set that has the property and that contains every set with the property as a [subset](/dictionary/definitions/subset).
  undergraduate:
    text: |-
      Consider a [collection](/dictionary/definitions/collection) $\mathcal{C}$ of sets.
      The _largest set_ in $\mathcal{C}$ is a set $A \in \mathcal{C}$ such that

      $$B \subseteq A \quad \text{for every } B \in \mathcal{C}.$$
properties:
  - |-
    A collection of sets has at most one largest set.
  - |-
    If the [union](/dictionary/definitions/set-union) of all sets in $\mathcal{C}$ is in $\mathcal{C}$, then the union is the largest set in $\mathcal{C}$.
  - |-
    The largest set in $\mathcal{C}$ is the maximum of $\mathcal{C}$ ordered by $\subseteq$.
---
### Common Uses

Some sets made from a set $S$ are the largest sets with a property:

- The [interior](/dictionary/definitions/interior) of $S$ is the largest [open set](/dictionary/definitions/open-set) contained in $S$.

### Largest and Maximal Sets

A largest set contains every set with the property.
A maximal set with the property is not a [proper subset](/dictionary/definitions/proper-subset) of another set with the property, but it need not contain the other sets with the property.
For example, among the sets of [integers](/dictionary/definitions/integer) with exactly one element, every set is maximal, but none is largest.

See [Smallest Set](/dictionary/definitions/smallest-set).
