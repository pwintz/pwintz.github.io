---
published: false
title: 'A hybrid arc with the hybrid time domain $[0, \infty) \times \setdef{0}$'
level: graduate
description: >-
  The hybrid arc flows forever without jumping, such as the solution $x(t, 0) = e^{-t}$ of $\dot{x} = -x$ on $C = \reals$ with an empty jump set.
figure:
  widget: function-plot
  aspect: 2 / 1
  params:
    var: t
    y_var: j
    x: [-0.4, 4.6]
    y: [-0.5, 3.5]
    curves:
      - { f: "0", from: 0, ends: "[ " }
  alt: "The hybrid time domain of the arc: every time from 0 on, with no jumps."
is: [
  complete_solution,
  continuous_hybrid_arc,
  eventually_continuous_hybrid_arc
]
is_not: [
  discrete_hybrid_arc,
  eventually_discrete_hybrid_arc,
  zeno_solution,
  genuinely_zeno_hybrid_arc
]
why:
  complete_solution: >-
    The hybrid arc on $[0, \infty) \times \setdef{0}$ is complete, because its ordinary time is unbounded.
  continuous_hybrid_arc: >-
    The hybrid arc on $[0, \infty) \times \setdef{0}$ is continuous, because it has no jumps.
  discrete_hybrid_arc: >-
    The hybrid arc on $[0, \infty) \times \setdef{0}$ is not discrete, because it flows.
  eventually_continuous_hybrid_arc: >-
    The hybrid arc on $[0, \infty) \times \setdef{0}$ is eventually continuous, because it has no jumps, so its number of jumps is $J = 0$, and its domain contains more than one point with $j = J$.
  eventually_discrete_hybrid_arc: >-
    The hybrid arc on $[0, \infty) \times \setdef{0}$ is not eventually discrete, because its ordinary time is unbounded, so it has no final ordinary time at which to jump.
  zeno_solution: >-
    The hybrid arc on $[0, \infty) \times \setdef{0}$ is not Zeno, because it has no jumps.
  genuinely_zeno_hybrid_arc: >-
    The hybrid arc on $[0, \infty) \times \setdef{0}$ is not genuinely Zeno, because it is not Zeno.
---
