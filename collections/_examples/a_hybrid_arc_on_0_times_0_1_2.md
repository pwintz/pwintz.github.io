---
published: false
title: 'A hybrid arc with the hybrid time domain $\setdef{0} \times \setdef{0, 1, 2, \dots}$'
level: graduate
description: >-
  The hybrid arc jumps over and over at the ordinary time $0$ and never flows, such as the solution from $(0, 0)$ of the bouncing ball, which is at rest on the ground in the jump set.
figure:
  widget: function-plot
  aspect: 2 / 1
  params:
    var: t
    y_var: j
    x: [-0.4, 4.6]
    y: [-0.5, 3.5]
    points:
      - { at: [0, 0] }
      - { at: [0, 1] }
      - { at: [0, 2] }
      - { at: [0, 3] }
    segments:
      - { from: [0, 0], to: [0, 1], color: 7, dash: true }
      - { from: [0, 1], to: [0, 2], color: 7, dash: true }
      - { from: [0, 2], to: [0, 3], color: 7, dash: true }
      - { from: [0, 3], to: [0, 3.5], color: 7, dash: true }
  alt: "The hybrid time domain of the arc: the ordinary time 0 after 0, 1, 2, 3, and every other number of jumps, with a jump between each two."
is: [
  complete_solution,
  discrete_hybrid_arc,
  eventually_discrete_hybrid_arc,
  zeno_solution
]
is_not: [
  continuous_hybrid_arc,
  eventually_continuous_hybrid_arc,
  genuinely_zeno_hybrid_arc
]
why:
  complete_solution: >-
    The hybrid arc on $\setdef{0} \times \setdef{0, 1, 2, \dots}$ is complete, because it has infinitely many jumps, so its domain is unbounded.
  continuous_hybrid_arc: >-
    The hybrid arc on $\setdef{0} \times \setdef{0, 1, 2, \dots}$ is not continuous, because it jumps.
  discrete_hybrid_arc: >-
    The hybrid arc on $\setdef{0} \times \setdef{0, 1, 2, \dots}$ is discrete, because all of its jumps are at the ordinary time $0$.
  eventually_continuous_hybrid_arc: >-
    The hybrid arc on $\setdef{0} \times \setdef{0, 1, 2, \dots}$ is not eventually continuous, because it has infinitely many jumps.
  eventually_discrete_hybrid_arc: >-
    The hybrid arc on $\setdef{0} \times \setdef{0, 1, 2, \dots}$ is eventually discrete, because it jumps at its final ordinary time $T = 0$.
  zeno_solution: >-
    The hybrid arc on $\setdef{0} \times \setdef{0, 1, 2, \dots}$ is Zeno, because it has infinitely many jumps while its ordinary time stays at $0$.
  genuinely_zeno_hybrid_arc: >-
    The hybrid arc on $\setdef{0} \times \setdef{0, 1, 2, \dots}$ is not genuinely Zeno, because its ordinary time reaches $T = 0$ instead of only approaching it.
---
