---
published: false
title: 'The functions $f_n(x) = x^n$ on $[0, 2]$, as $n \to \infty$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-0.1, 2.15]
    y: [-0.2, 4.5]
    curves:
      - { f: "x", from: 0, to: 2, ends: "[]", label: 'f_1' }
      - { f: "x^2", from: 0, to: 2, ends: "[]", label: 'f_2' }
      - { f: "x^4", from: 0, to: 2, ends: "[]", label: 'f_4' }
      - { f: "x^8", from: 0, to: 2, ends: "[]", label: 'f_8' }
  alt: "The graphs of x^n on [0, 2] for n = 1, 2, 4, and 8. For x below 1, the values approach 0 as n grows; at x = 1 they are all 1; and for x above 1 they grow without bound."
is_not: [
  pointwise_convergence,
  uniform_convergence
]
why:
  pointwise_convergence: >-
    The functions $f_n(x) = x^n$ on $[0, 2]$ do not converge pointwise, because at each $x > 1$, such as $x = 2$, the values $x^n$ grow without bound.
  uniform_convergence: >-
    The functions $f_n(x) = x^n$ on $[0, 2]$ do not converge uniformly, because they do not converge pointwise.
---
