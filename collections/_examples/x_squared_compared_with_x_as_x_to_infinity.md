---
title: '$x^2$ compared with $x$, as $x \to \infty$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    curves:
      - {"f": "x^2", "label": "f"}
      - {"f": "x", "label": "g"}
  caption: |-
    The graphs of $f(x) = x^2$ and $g(x) = x$.
  alt: "The graphs of y = x squared and y = x, which meet at (0, 0) and (1, 1). For x greater than 1, x squared is greater than x."
is: [big_Omega]
is_not: [
  big_O,
  little_o,
  big_Theta,
  asymptotically_equivalent
]
why:
  big_O: >-
    The function $x^2$ is not $O(x)$ as $x \to \infty$, because $x^2$ grows faster than every constant times $x$: $x^2 > c x$ for every $x > c$.
  big_Omega: >-
    The function $x^2$ is $\Omega(x)$ as $x \to \infty$, because $x^2 \geq x$ for every $x \geq 1$.
  little_o: >-
    The function $x^2$ is not $o(x)$ as $x \to \infty$, because the ratio $x^2/x = x$ grows without bound instead of tending to $0$.
  big_Theta: >-
    The function $x^2$ is not $\Theta(x)$ as $x \to \infty$, because $x^2$ is not $O(x)$.
  asymptotically_equivalent: >-
    The function $x^2$ is not asymptotically equivalent to $x$ as $x \to \infty$, because the ratio $x^2/x = x$ does not tend to $1$.
---
