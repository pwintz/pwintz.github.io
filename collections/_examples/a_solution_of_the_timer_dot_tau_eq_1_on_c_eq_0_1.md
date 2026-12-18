---
published: false
title: 'A maximal solution of the timer hybrid system $\dot{\tau} = 1$ on $C = [0, 1]$, $\tau^{+} = 0$ on $D = \setdef{1}$'
level: graduate
figure:
  widget: function-plot
  params:
    var: t
    y_var: '\tau'
    x: [-0.5, 5.8]
    y: [-0.3, 1.4]
    curves:
      - { f: "t", from: 0, to: 1, ends: "[]" }
      - { f: "t - 1", from: 1, to: 2, ends: "[]", same: true }
      - { f: "t - 2", from: 2, to: 3, ends: "[]", same: true }
      - { f: "t - 3", from: 3, to: 4, ends: "[]", same: true }
      - { f: "t - 4", from: 4, to: 5, ends: "[]", same: true }
      - { f: "t - 5", from: 5, to: 6, ends: "[ ", same: true }
  caption: |-
    The timer $\tau$ against the flow time $t$, starting from $\tau = 0$.
  alt: "A solution of the timer: it increases from 0 to 1 at slope 1, then jumps back to 0, over and over."
# Note: Solutions to the timer system are not inherently maximal---we can stop a solution prematurely. So, we need to consider a maximal solution to ensure it is complete.
is: [
  hybrid_arc,
  solution_hybrid_system,
  complete_solution,
  maximal_solution
]
is_not: [
  zeno_solution,
  continuous_hybrid_arc,
  discrete_hybrid_arc,
  eventually_continuous_hybrid_arc,
  eventually_discrete_hybrid_arc,
  genuinely_zeno_hybrid_arc
]
why:
  hybrid_arc: >-
    A maximal solution of the timer is a hybrid arc, because its domain is a hybrid time domain, and between jumps it increases at slope $1$, so $t \mapsto \phi(t, j)$ is absolutely continuous on each interval of flow.
  solution_hybrid_system: >-
    A maximal solution of the timer satisfies the conditions for a solution of the timer hybrid system: it flows with $\dot{\tau} = 1$ in $C = [0, 1]$, and it jumps only from $\tau = 1$, which is in $D$, to $\tau^{+} = 0$.
  maximal_solution: >-
    A maximal solution of the timer is maximal by choice, since a solution of the timer that stops early is not maximal (see the restricted solution below).
  zeno_solution: >-
    A maximal solution of the timer is not Zeno, because it flows for one unit of time between jumps, so its flow time grows without bound.
  complete_solution: >-
    A maximal solution of the timer is complete, because the timer can always continue: it flows from $0$ to $1$, jumps back to $0$, and repeats, so a solution that stops can be extended.
  continuous_hybrid_arc: >-
    A maximal solution of the timer is not a continuous hybrid arc, because it jumps each time $\tau$ reaches $1$.
  discrete_hybrid_arc: >-
    A maximal solution of the timer is not a discrete hybrid arc, because it flows between jumps.
  eventually_continuous_hybrid_arc: >-
    A maximal solution of the timer is not eventually continuous, because it has infinitely many jumps.
  eventually_discrete_hybrid_arc: >-
    A maximal solution of the timer is not eventually discrete, because its ordinary time is unbounded, so it has no final ordinary time at which to jump.
  genuinely_zeno_hybrid_arc: >-
    A maximal solution of the timer is not genuinely Zeno, because it is not Zeno.
---
