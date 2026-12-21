---
title: '$f(x) = x^2$, as a function $f : \reals \to [0, \infty)$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    curves:
      - {"f": "x^2", "label": "f"}
  caption: |-
    The graph of $f(x) = x^2$.
  alt: "The graph of y = x squared, a parabola with its minimum at the origin."
is: [
  even_function,
  surjective
]
is_not: [
  injective,
  bijective
]
values:
  domain: '$\reals$'
  codomain: '$[0, \infty)$'
  range_image: '$f(\reals) = [0, \infty)$'
  image: '$f([-1, 2]) = [0, 4]$'
  preimage: '$f\invs(\setdef{4}) = \setdef{-2, 2}$'
why:
  even_function: >-
    The function $f(x) = x^2$, as a function $\reals \to [0, \infty)$, is even, because $(-x)^2 = x^2$ for every real number $x$.
  surjective: >-
    The function $f(x) = x^2$, as a function $\reals \to [0, \infty)$, is surjective, because every number $y$ in the codomain $[0, \infty)$ is the square $(\sqrt{y})^2$ of a real number.
  injective: >-
    The function $f(x) = x^2$, as a function $\reals \to [0, \infty)$, is not injective, because $f(-2) = f(2) = 4$.
  bijective: >-
    The function $f(x) = x^2$, as a function $\reals \to [0, \infty)$, is not bijective, because $f$ is not injective.
  codomain: >-
    The codomain of $f(x) = x^2$, as a function $\reals \to [0, \infty)$, is $[0, \infty)$, because $f$ is declared as a function from $\reals$ to $[0, \infty)$.
---
