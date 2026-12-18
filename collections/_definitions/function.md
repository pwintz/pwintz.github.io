---
title: Function
term: function
applies_to: mappings
synonyms: [map, mapping]
levels:
  elementary:
    text: |-
      A _function_ is a rule that takes an input and gives exactly one output.
  high-school:
    text: |-
      Consider two [sets](/dictionary/definitions/set) $X$ and $Y$.
      A _function_ $f : X \to Y$ assigns to each [element](/dictionary/definitions/element-of) $x$ of $X$ exactly one element $f(x)$ of $Y$.
      The set $X$ is called the [domain](/dictionary/definitions/domain) of $f$, and $Y$ is called the [codomain](/dictionary/definitions/codomain) of $f$.
    figure:
      widget: set-map
      aspect: 4 / 3
      params:
        domain: ["1", "2", "3"]
        codomain: ["4", "5", "6", "7"]
        map: ["4", "6", "5"]
        edit: true
        edit_sets: true
      caption: |-
        A function $f$ from a set $X$ to a set $Y$. Type the elements of $X$ and $Y$, and choose the output of each input.
  graduate:
    context: set theory
    text: |-
      Consider two sets $X$ and $Y$, and their Cartesian product $X \times Y$.
      A _function_ from $X$ to $Y$ is a [subset](/dictionary/definitions/subset) $f \subseteq X \times Y$ such that for each $x \in X$ there is exactly one $y \in Y$ such that $(x, y) \in f$.
      In this formalization, a function is identified with its graph (together with its [codomain](/dictionary/definitions/codomain)).
---
