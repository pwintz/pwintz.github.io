---
published: false
title: 'The functions $f_n(x) = x/n$ on $\reals$, as $n \to \infty$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-4, 4]
    y: [-4, 4]
    curves:
      - { f: "x", color: 0, label: 'f_1' }
      - { f: "x/2", color: 1, label: 'f_2' }
      - { f: "x/4", color: 2, label: 'f_4' }
      - { f: "x/8", color: 4, label: 'f_8' }
  alt: "The lines y = x/n for n = 1, 2, 4, and 8. Each one is flatter than the one before, so at each fixed x the values approach 0, but each line still rises without bound far from the origin."
is: [pointwise_convergence]
is_not: [uniform_convergence]
why:
  pointwise_convergence: >-
    The functions $f_n(x) = x/n$ on $\reals$ converge pointwise to $0$, because $x/n \to 0$ for each fixed number $x$.
  uniform_convergence: >-
    The functions $f_n(x) = x/n$ on $\reals$ do not converge uniformly to $0$, because $\sup_{x \in \reals} \abs{x/n} = \infty$ for every $n$: far enough from $0$, each $f_n$ is far from $0$.
---
