---
title: Bijective Function
term: bijective
applies_to: functions
synonyms: [bijection, one-to-one correspondence, invertible function]
levels:
  elementary:
    text: |-
      Think of a function as a machine that sends each input to an output.
      The function is _bijective_ if it pairs things up perfectly: every possible output is used by exactly one input.
  high-school:
    text: |-
      Consider a function and its [codomain](/dictionary/definitions/codomain).
      The function is _bijective_ if it is both [injective](/dictionary/definitions/injective) and [surjective](/dictionary/definitions/surjective): each element of the codomain is the output of exactly one input.
    figure:
      widget: set-map
      aspect: 4 / 3
      params:
        domain: ["1", "2", "3"]
        codomains: [["4", "5"], ["4", "5", "6"], ["4", "5", "6", "7"]]
        codomain: ["4", "5", "6", "7"]
        map: ["4", "6", "5"]
        edit: true
        check: [injective, surjective, bijective]
      caption: |-
        A function $f$ from $\setdef{1, 2, 3}$ to a codomain $Y$.
        Choose $Y$ and the outputs $f(1)$, $f(2)$, and $f(3)$.
      alt: "An oval of inputs 1, 2, and 3 with arrows to an oval of outputs, with menus that choose the codomain and each output, and a key that says whether the function is injective, surjective, and bijective."
  undergraduate:
    text: |-
      Consider a function $f : X \to Y$.
      The function $f$ is _bijective_ if $f$ is [injective](/dictionary/definitions/injective) and [surjective](/dictionary/definitions/surjective).
properties:
  - |-
    A function $f : X \to Y$ is bijective if and only if it has an inverse function $f\invs : Y \to X$.
  - |-
    A [composition](/dictionary/definitions/function-composition) of bijections is a bijection.
---
