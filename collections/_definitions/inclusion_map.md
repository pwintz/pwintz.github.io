---
title: Inclusion Map
term: inclusion map
applies_to: subsets
synonyms: [inclusion function, canonical injection, '$\iota$']
levels:
  undergraduate:
    text: |-
      Consider a set $Y$ and a [subset](/dictionary/definitions/subset) $A$ of $Y$.
      The _inclusion map_ of $A$ into $Y$ is the function $\iota : A \to Y$ that sends each element of $A$ to itself, as an element of $Y$:

      $$\iota(a) = a \quad \text{for all } a \in A.$$

      The inclusion map is often written with a hooked arrow, $\iota : A \hookrightarrow Y$.
    figure:
      widget: set-map
      aspect: 3 / 2
      params:
        domain: ["1", "2", "3"]
        codomains: [["1", "2", "3"], ["1", "2", "3", "4"], ["1", "2", "3", "4", "5"]]
        codomain: ["1", "2", "3", "4", "5"]
        map: ["1", "2", "3"]
        name: '\iota'
        domain_name: A
        codomain_name: Y
        check: [injective, surjective, identity]
      caption: |-
        The inclusion map $\iota$ of $A = \setdef{1, 2, 3}$ into a set $Y$.
        Choose $Y$.
      alt: "An oval of the elements 1, 2, and 3 with an arrow from each to the same element in a larger oval, with a menu that chooses the larger set and a key that says whether the map is injective, surjective, and an identity function."
properties:
  - |-
    The inclusion map of $A$ into $Y$ is [injective](/dictionary/definitions/injective).
    The inclusion map is [surjective](/dictionary/definitions/surjective) only when $A = Y$, and then it is the [identity function](/dictionary/definitions/identity-function) on $Y$.
  - |-
    For a function $f : Y \to Z$ and inclusion map $\iota : A \hookrightarrow Y$, the [composition](/dictionary/definitions/function-composition) $f \circ \iota$ is the [restriction](/dictionary/definitions/restriction-of-function) of $f$ to $A$.
  - |-
    If $Y$ is a topological space and $A$ has the [subspace topology](/dictionary/definitions/subspace-topology), then the inclusion map of $A$ into $Y$ is [continuous](/dictionary/definitions/continuous); in fact, the inclusion map is a [topological embedding](/dictionary/definitions/topological-embedding).
---
