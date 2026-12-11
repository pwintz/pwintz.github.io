---
published: false
title: 'The maximal solutions $\phi_i$ of the timer $\dot{\tau} = 1$ on $C = [0, 1]$, $\tau^{+} = 0$ on $D = \setdef{1}$ from $\tau = 1/i$'
level: graduate
description: >-
  The sequence of maximal solutions $\phi_1, \phi_2, \phi_3, \dots$ of the timer hybrid system, where $\phi_i$ starts from $\phi_i(0, 0) = 1/i$, compared with the maximal solution $\phi$ from $\phi(0, 0) = 0$.
figure:
  widget: function-plot
  params:
    var: t
    y_var: '\tau'
    x: [-0.2, 3.2]
    y: [-0.2, 1.3]
    curves:
      - { f: "t", from: 0, to: 1, ends: "[]", key: '\phi' }
      - { f: "t - 1", from: 1, to: 2, ends: "[]", same: true }
      - { f: "t - 2", from: 2, to: 3.2, ends: "[ ", same: true }
      - { f: "t + 0.5", from: 0, to: 0.5, ends: "[]", color: 1, key: '\phi_2' }
      - { f: "t - 0.5", from: 0.5, to: 1.5, ends: "[]", same: true }
      - { f: "t - 1.5", from: 1.5, to: 2.5, ends: "[]", same: true }
      - { f: "t - 2.5", from: 2.5, to: 3.2, ends: "[ ", same: true }
      - { f: "t + 0.25", from: 0, to: 0.75, ends: "[]", color: 2, key: '\phi_4' }
      - { f: "t - 0.75", from: 0.75, to: 1.75, ends: "[]", same: true }
      - { f: "t - 1.75", from: 1.75, to: 2.75, ends: "[]", same: true }
      - { f: "t - 2.75", from: 2.75, to: 3.2, ends: "[ ", same: true }
  caption: |-
    The solution $\phi_2$ of the timer from $\tau = 1/2$, the solution $\phi_4$ from $\tau = 1/4$, and the solution $\phi$ from $\tau = 0$, against the ordinary time $t$.
  alt: "Three solutions of the timer, each increasing at slope 1 to 1 and jumping back to 0, over and over. The solution from 0 jumps at t = 1, 2, and 3, the solution from 1/2 jumps at t = 0.5, 1.5, and 2.5, and the solution from 1/4 jumps at t = 0.75, 1.75, and 2.75, closer to the jumps of the solution from 0."
is: [graphically_convergent]
why:
  graphically_convergent: |-
    The maximal solutions $\phi_i$ of the timer from $\tau = 1/i$ converge graphically to the maximal solution $\phi$ from $\tau = 0$.
    The solution $\phi$ jumps at the times $t = 1, 2, 3, \dots$, with $\phi(t, j) = t - j$, and the solution $\phi_i$ jumps at the times $t = 1 - 1/i, 2 - 1/i, 3 - 1/i, \dots$, with

    $$\phi_i(t, j) = t - j + 1/i = \phi(t + 1/i, j).$$

    So the graph of $\phi_i$ is the graph of $\phi$ moved earlier by $1/i$ in the ordinary time $t$, with the part before $t = 0$ cut off, and these graphs converge to the graph of $\phi$ as $i \to \infty$.
    Compared at equal hybrid times, the solutions do not converge: for $1 - 1/i < t \leq 1$, the solution $\phi$ has not jumped yet, but $\phi_i$ has, so $(t, 0)$ is in the domain of $\phi$ but not in the domain of $\phi_i$.
---
