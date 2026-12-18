---
published: false
title: 'A hybrid arc with the hybrid time domain $[0, 1] \times \setdef{0}$'
level: graduate
description: >-
  The hybrid arc flows from $t = 0$ to $t = 1$ without jumping, and then it stops.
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
  alt: "The hybrid time domain of the arc: the times from 0 to 1, with no jumps."
is: [
  continuous_hybrid_arc,
  eventually_continuous_hybrid_arc
]
is_not: [
  complete_solution,
  discrete_hybrid_arc,
  eventually_discrete_hybrid_arc,
  zeno_solution,
  genuinely_zeno_hybrid_arc
]
why:
  complete_solution: >-
    The hybrid arc on $[0, 1] \times \setdef{0}$ is not complete, because its hybrid time domain is bounded.
  continuous_hybrid_arc: >-
    The hybrid arc on $[0, 1] \times \setdef{0}$ is continuous, because its domain has more than one point and no jumps.
  discrete_hybrid_arc: >-
    The hybrid arc on $[0, 1] \times \setdef{0}$ is not discrete, because it flows from $t = 0$ to $t = 1$.
  eventually_continuous_hybrid_arc: >-
    The hybrid arc on $[0, 1] \times \setdef{0}$ is eventually continuous, because it has no jumps, so its number of jumps is $J = 0$, and its domain contains more than one point with $j = J$.
  eventually_discrete_hybrid_arc: >-
    The hybrid arc on $[0, 1] \times \setdef{0}$ is not eventually discrete, because it does not jump at its final ordinary time $T = 1$.
  zeno_solution: >-
    The hybrid arc on $[0, 1] \times \setdef{0}$ is not Zeno, because it has no jumps.
  genuinely_zeno_hybrid_arc: >-
    The hybrid arc on $[0, 1] \times \setdef{0}$ is not genuinely Zeno, because it is not Zeno.
---
