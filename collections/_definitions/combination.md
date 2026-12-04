---
title: Combination
term: combination
applies_to: selections of objects
synonyms: [unordered selection]
levels:
  high-school:
    text: |-
      Consider a set of $n$ objects and a number $k \leq n$.
      A _combination_ of $k$ of the $n$ objects is a selection of $k$ different objects from the set, in which the order of the objects does not matter.
    figure:
      widget: selections
      aspect: 16 / 9
      params:
        n: 3
        k: 2
        show: combinations
        choose: true
      caption: |-
        The combinations of $k$ of $n$ objects, each drawn as a round bag of tokens.
      alt: "Every set of k of n lettered objects, each drawn as a round bag with its tokens loose inside, with menus for n and k in a sentence above it and the count below it."
  undergraduate:
    context: combinatorics
    text: |-
      Consider a set $S$ with $n$ elements and a number $k \leq n$.
      A _$k$-combination_ of $S$ is a [subset](/dictionary/definitions/subset) of $S$ with $k$ elements.
    figure:
      widget: k-selection
      aspect: 2 / 1
      params:
        mode: subset
        n: 4
        subset: [A, C]
      caption: |-
        A set $S$ and a subset $T \subseteq S$.
      alt: "A round set S of lettered tokens, with the chosen ones ringed, and a round set T of the chosen tokens beside it, with a menu for n."
properties:
  - |-
    The number of combinations of $k$ of $n$ objects is the [binomial coefficient](/dictionary/definitions/binomial-coefficient) $\binom{n}{k}$, read "$n$ choose $k$."
  - |-
    Each combination of $k$ objects can be put in order in $k!$ ways, so each combination corresponds to $k!$ [permutations](/dictionary/definitions/permutation).
---
