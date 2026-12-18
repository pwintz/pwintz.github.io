---
published: false
title: 'A hybrid arc with the hybrid time domain $([0, 1] \times \setdef{0}) \cup ([1, \infty) \times \setdef{1})$'
level: graduate
description: >-
  The hybrid arc flows until $t = 1$, jumps once, and then flows forever.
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
      - { f: "1", from: 1, ends: "[ ", same: true }
    segments:
      - { from: [1, 0], to: [1, 1], color: 7, dash: true }
  alt: "The hybrid time domain of the arc: the times from 0 to 1 with no jumps, then a jump at time 1, then every time from 1 on after one jump."
is: [
  complete_solution,
  eventually_continuous_hybrid_arc
]
is_not: [
  continuous_hybrid_arc,
  discrete_hybrid_arc,
  eventually_discrete_hybrid_arc,
  zeno_solution,
  genuinely_zeno_hybrid_arc
]
why:
  complete_solution: >-
    The hybrid arc that jumps once at $t = 1$ and then flows forever is complete, because its ordinary time is unbounded.
  continuous_hybrid_arc: >-
    The hybrid arc that jumps once at $t = 1$ and then flows forever is not continuous, because it jumps.
  discrete_hybrid_arc: >-
    The hybrid arc that jumps once at $t = 1$ and then flows forever is not discrete, because it flows.
  eventually_continuous_hybrid_arc: >-
    The hybrid arc that jumps once at $t = 1$ and then flows forever is eventually continuous, because it has one jump and flows on $[1, \infty) \times \setdef{1}$ after it.
  eventually_discrete_hybrid_arc: >-
    The hybrid arc that jumps once at $t = 1$ and then flows forever is not eventually discrete, because its ordinary time is unbounded, so it has no final ordinary time at which to jump.
  zeno_solution: >-
    The hybrid arc that jumps once at $t = 1$ and then flows forever is not Zeno, because it has only one jump.
  genuinely_zeno_hybrid_arc: >-
    The hybrid arc that jumps once at $t = 1$ and then flows forever is not genuinely Zeno, because it is not Zeno.
---
