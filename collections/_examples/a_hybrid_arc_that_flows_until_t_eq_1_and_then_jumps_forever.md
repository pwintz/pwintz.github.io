---
published: false
title: 'A hybrid arc with the hybrid time domain $([0, 1] \times \setdef{0}) \cup (\setdef{1} \times \setdef{1, 2, 3, \dots})$'
level: graduate
description: >-
  The hybrid arc flows until $t = 1$, and then it jumps over and over at $t = 1$.
figure:
  widget: function-plot
  aspect: 2 / 1
  params:
    var: t
    y_var: j
    x: [-0.4, 4.6]
    y: [-0.5, 3.5]
    curves:
      - { f: "0", from: 0, to: 1, ends: "[]" }
    points:
      - { at: [1, 1] }
      - { at: [1, 2] }
      - { at: [1, 3] }
    segments:
      - { from: [1, 0], to: [1, 1], color: 7, dash: true }
      - { from: [1, 1], to: [1, 2], color: 7, dash: true }
      - { from: [1, 2], to: [1, 3], color: 7, dash: true }
      - { from: [1, 3], to: [1, 3.5], color: 7, dash: true }
  alt: "The hybrid time domain of the arc: the times from 0 to 1 with no jumps, then the single time 1 after 1, 2, 3, and every other number of jumps."
is: [
  complete_solution,
  eventually_discrete_hybrid_arc,
  zeno_solution
]
is_not: [
  continuous_hybrid_arc,
  discrete_hybrid_arc,
  eventually_continuous_hybrid_arc,
  genuinely_zeno_hybrid_arc
]
why:
  complete_solution: >-
    The hybrid arc that flows until $t = 1$ and then jumps forever is complete, because it has infinitely many jumps, so its domain is unbounded.
  continuous_hybrid_arc: >-
    The hybrid arc that flows until $t = 1$ and then jumps forever is not continuous, because it jumps.
  discrete_hybrid_arc: >-
    The hybrid arc that flows until $t = 1$ and then jumps forever is not discrete, because it flows from $t = 0$ to $t = 1$.
  eventually_continuous_hybrid_arc: >-
    The hybrid arc that flows until $t = 1$ and then jumps forever is not eventually continuous, because it has infinitely many jumps.
  eventually_discrete_hybrid_arc: >-
    The hybrid arc that flows until $t = 1$ and then jumps forever is eventually discrete, because it jumps at its final ordinary time $T = 1$.
  zeno_solution: >-
    The hybrid arc that flows until $t = 1$ and then jumps forever is Zeno, because it has infinitely many jumps while its ordinary time stays at most $1$.
  genuinely_zeno_hybrid_arc: >-
    The hybrid arc that flows until $t = 1$ and then jumps forever is not genuinely Zeno, because its ordinary time reaches $T = 1$ instead of only approaching it.
---
