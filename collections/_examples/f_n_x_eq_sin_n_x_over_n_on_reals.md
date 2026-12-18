---
published: false
title: 'The functions $f_n(x) = \sin(n x)/n$ on $\reals$, as $n \to \infty$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-3.2, 3.2]
    y: [-1.2, 1.2]
    curves:
      - { f: "sin(x)", color: 0, key: 'f_1' }
      - { f: "sin(3x)/3", color: 1, key: 'f_3' }
      - { f: "sin(9x)/9", color: 2, key: 'f_9' }
  alt: "The graphs of sin(nx)/n for n = 1, 3, and 9. Each one wiggles faster than the one before, but stays within 1/n of 0 at every x."
is: [
  pointwise_convergence,
  uniform_convergence
]
why:
  pointwise_convergence: >-
    The functions $f_n(x) = \sin(n x)/n$ on $\reals$ converge pointwise to $0$, because they converge uniformly to $0$.
  uniform_convergence: >-
    The functions $f_n(x) = \sin(n x)/n$ on $\reals$ converge uniformly to $0$, because $\abs{\sin(n x)/n} \leq 1/n$ at every $x$, so $\sup_{x \in \reals} \abs{f_n(x)} \leq 1/n \to 0$.
---
