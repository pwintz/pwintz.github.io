---
title: Surjective Function
term: surjective
applies_to: functions
synonyms: [surjection, onto]
levels:
  # elementary:
  #   text: |-
  #     A function is _surjective_ if every possible output is used by at least one input.
  high-school:
    text: |-
      A function is _surjective_ if every element of the [codomain](/dictionary/definitions/codomain) is an output for some input.
    figure:
      widget: set-map
      aspect: 3 / 2
      params:
        domain: ["1", "2", "3"]
        codomains: [["4", "5"], ["4", "5", "6"], ["4", "5", "6", "7"]]
        codomain: ["4", "5", "6", "7"]
        map: ["4", "6", "5"]
        edit: true
        check: [surjective]
      caption: |-
        A function $f$ from $\setdef{1, 2, 3}$ to a codomain $Y$.
        Choose $Y$ and the outputs $f(1)$, $f(2)$, and $f(3)$.
      alt: "An oval of inputs 1, 2, and 3 with arrows to an oval of outputs, with menus that choose the codomain and each output, and a key that says whether the function is surjective."
  undergraduate:
    text: |-
      A function $f : X \to Y$ is _surjective_ if for every $y \in Y$ there exists $x \in X$ such that $f(x) = y$.
properties:
  - |-
    A function is surjective if and only if its [range](/dictionary/definitions/range-image) equals its [codomain](/dictionary/definitions/codomain), so whether it is surjective depends on the choice of codomain.
---
