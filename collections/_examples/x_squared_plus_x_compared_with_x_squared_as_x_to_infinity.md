---
published: false
title: '$x^2 + x$ compared with $x^2$, as $x \to \infty$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    curves:
      - {"f": "x^2 + x", "label": "f"}
      - {"f": "x^2", "label": "g"}
  caption: |-
    The graphs of $f(x) = x^2 + x$ and $g(x) = x^2$.
  alt: "The graphs of y = x squared plus x and y = x squared, two parabolas of the same shape, one shifted from the other."
is: [
  big_O,
  big_Theta,
  big_Omega,
  asymptotically_equivalent
]
is_not: [little_o]
why:
  asymptotically_equivalent: >-
    The function $x^2 + x$ is asymptotically equivalent to $x^2$ as $x \to \infty$, because the ratio $(x^2 + x)/x^2 = 1 + 1/x$ tends to $1$.
  big_O: >-
    The function $x^2 + x$ is $O(x^2)$ as $x \to \infty$, because $x^2 + x \leq 2 x^2$ for every $x \geq 1$.
  big_Theta: >-
    The function $x^2 + x$ is $\Theta(x^2)$ as $x \to \infty$, because $x^2 + x$ is both $O(x^2)$ and $\Omega(x^2)$.
  big_Omega: >-
    The function $x^2 + x$ is $\Omega(x^2)$ as $x \to \infty$, because $x^2 + x \geq x^2$ for every $x \geq 0$.
  little_o: >-
    The function $x^2 + x$ is not $o(x^2)$ as $x \to \infty$, because the ratio $(x^2 + x)/x^2$ tends to $1$, not to $0$.
---
