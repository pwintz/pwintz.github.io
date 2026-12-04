---
title: Permutation
full_width: true
term: permutation
applies_to: arrangements of objects
synonyms: [arrangement, ordered selection]
levels:
  elementary: 
    text: |-
      A _permutation_ of a list of items is another list that has the same objects in a different order. 
  high-school:
    text: |-
      Consider a set of $n$ objects and a number $k \leq n$.
      A _permutation_ of $k$ of the $n$ objects is an ordered list of $k$ different objects from the set, in which the order of the objects matters.
    figure:
      widget: selections
      aspect: 16 / 9
      params:
        n: 3
        k: 2
        show: permutations
        choose: true
      caption: |-
        The permutations of $k$ of $n$ objects, each drawn as a row of boxes.
      alt: "Every ordered list of k of n lettered objects, each drawn as a row of boxes with one token in each box, with menus for n and k in a sentence above it and the count below it."
  undergraduate:
    context: combinatorics
    text: |-
      Consider a set $S$ with $n$ elements and a number $k \leq n$.
      A _$k$-permutation_ of $S$ is an [injective](/dictionary/definitions/injective) function

      $$\sigma : \setdef{1, \dots, k} \to S,$$

      which lists the elements $\sigma(1), \dots, \sigma(k)$ in order.
      A _permutation_ of $S$ is an $n$-permutation of $S$, which is the same as a [bijective](/dictionary/definitions/bijective) function from $\setdef{1, \dots, n}$ to $S$.
    figure:
      widget: k-selection
      aspect: 16 / 9
      params:
        mode: function
        n: 4
        k: 2
        sigma: [B, D]
      caption: |-
        A function $\sigma : \setdef{1, \dots, k} \to S$, as arrows from $1, \dots, k$ to the elements of $S$, and the list $(\sigma(1), \dots, \sigma(k))$.
      alt: "Dots 1 to k in an oval with arrows to lettered tokens in a round set S, and the list of the outputs as a row of boxes, with menus for n, k, and each output."
properties:
  - |-
    The [number of permutations](/dictionary/definitions/number-of-permutations) of $k$ of $n$ objects is $P(n, k) = n! / (n - k)!$, and the number of permutations of all $n$ objects is $n!$.
---
In algebra, a _permutation_ of a set $S$ is a bijection from $S$ to $S$, and the permutations of $\setdef{1, \dots, n}$ form the symmetric group $S_n$.
