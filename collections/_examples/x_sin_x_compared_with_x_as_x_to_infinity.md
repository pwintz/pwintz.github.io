---
published: false
title: '$x \sin x$ compared with $x$, as $x \to \infty$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-10, 10]
    curves:
      - {"f": "x sin(x)", "label": "f"}
      - {"f": "x", "label": "g"}
  caption: |-
    The graphs of $f(x) = x \sin x$ and $g(x) = x$.
  alt: "The graphs of y = x sin(x), which oscillates with growing amplitude, and y = x."
is: [big_O]
is_not: [
  little_o,
  big_Theta,
  big_Omega,
  asymptotically_equivalent
]
why:
  asymptotically_equivalent: >-
    The function $x \sin x$ is not asymptotically equivalent to $x$ as $x \to \infty$, because the ratio $\sin x$ of $x \sin x$ to $x$ does not tend to $1$.
  big_O: >-
    The function $x \sin x$ is $O(x)$ as $x \to \infty$, because $\abs{x \sin x} \leq \abs{x}$.
  little_o: >-
    The function $x \sin x$ is not $o(x)$ as $x \to \infty$, because the ratio $\sin x$ of $x \sin x$ to $x$ does not tend to $0$.
  big_Theta: >-
    The function $x \sin x$ is not $\Theta(x)$ as $x \to \infty$, because $x \sin x$ is not $\Omega(x)$.
  big_Omega: >-
    The function $x \sin x$ is not $\Omega(x)$ as $x \to \infty$, because $x \sin x = 0$ at every multiple of $\pi$, so no positive constant $c$ gives $\abs{x \sin x} \geq c x$ for every large $x$.
---
