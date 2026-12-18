---
published: false
title: 'A solution of the bouncing ball modeled as a hybrid system with a coefficient of restitution less than $1$'
level: graduate
is: [
  complete_solution,
  maximal_solution,
  zeno_solution,
  genuinely_zeno_hybrid_arc
]
is_not: [
  continuous_hybrid_arc,
  discrete_hybrid_arc,
  eventually_continuous_hybrid_arc,
  eventually_discrete_hybrid_arc
]
why:
  zeno_solution: >-
    The bouncing ball's solution is Zeno because the time between bounces shrinks geometrically, so the infinitely many bounces happen in finite time.
  complete_solution: >-
    The bouncing ball's solution is complete and maximal because it has infinitely many bounces.
  continuous_hybrid_arc: >-
    The bouncing ball's solution is not a continuous hybrid arc, because it jumps at each bounce.
  discrete_hybrid_arc: >-
    The bouncing ball's solution is not a discrete hybrid arc, because it flows between bounces.
  eventually_continuous_hybrid_arc: >-
    The bouncing ball's solution is not eventually continuous, because it has infinitely many jumps.
  eventually_discrete_hybrid_arc: >-
    The bouncing ball's solution is not eventually discrete, because its ordinary time only approaches the time $T$ at which the bounces pile up, so it never jumps at $T$.
  genuinely_zeno_hybrid_arc: >-
    The bouncing ball's solution is genuinely Zeno, because its ordinary time approaches the time $T$ at which the bounces pile up without reaching it.
---
