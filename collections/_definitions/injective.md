---
title: Injective Function
term: injective
applies_to: functions
synonyms: [injection, one-to-one]
levels:
  # elementary:
  #   text: |-
  #     Think of a function as a machine that sends each input to an output.
  #     The function is _injective_ if no two different inputs give the same output.
  high-school:
    text: |-
      A function $f$ is _injective_ if every two different inputs $x$ and $y$ give different outputs: $f(x) \neq f(y)$.
    figure:
      widget: set-map
      aspect: 3 / 2
      params:
        domain: ["1", "2", "3"]
        codomains: [["4", "5"], ["4", "5", "6"], ["4", "5", "6", "7"]]
        codomain: ["4", "5", "6"]
        map: ["4", "5", "5"]
        edit: true
        check: [injective]
      caption: |-
        A function $f$ from $\setdef{1, 2, 3}$ to a codomain $Y$.
        Choose $Y$ and the outputs $f(1)$, $f(2)$, and $f(3)$.
      alt: "An oval of inputs 1, 2, and 3 with arrows to an oval of outputs, with menus that choose the codomain and each output, and a key that says whether the function is injective."
  undergraduate:
    text: |-
      Consider a function $f : X \to Y$.
      The function $f$ is _injective_ if, for all $x_1, x_2 \in X$,

      $$f(x_1) = f(x_2) \implies x_1 = x_2.$$
---
"One-to-one" (injective) is easily confused with "one-to-one correspondence" ([bijective](/dictionary/definitions/bijective)).
