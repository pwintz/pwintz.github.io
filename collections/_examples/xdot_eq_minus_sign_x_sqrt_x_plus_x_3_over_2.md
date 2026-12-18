---
published: false
title: '$\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)$'
level: graduate
description: >-
  For $x_0 > 0$, the solution is $x(t) = \tan^2 \bigl( \arctan \sqrt{x_0} - t/2 \bigr)$ until it reaches $0$ at the time $T(x_0) = 2 \arctan \sqrt{x_0}$, and then it stays at $0$.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [0, 3.5]
    y: [0, 6]
    var: t
    y_var: x
    curves:
      - { f: "(tan(atan(1) - t/2))^2", from: 0, to: 1.5708, ends: "[]", color: 0, key: 'x_0 = 1' }
      - { f: "(tan(atan(2) - t/2))^2", from: 0, to: 2.2143, ends: "[]", color: 1, key: 'x_0 = 4' }
      - { f: "(tan(atan(4) - t/2))^2", from: 0, to: 2.6516, ends: " ]", color: 2, key: 'x_0 = 16' }
      - { f: "(tan(atan(10) - t/2))^2", from: 0, to: 2.9423, ends: " ]", color: 4, key: 'x_0 = 100' }
    segments:
      - { from: [3.1416, 0], to: [3.1416, 6], color: 6, dash: true }
    points:
      - { at: [3.1416, 0], label: 't = \pi', label_side: "e" }
  alt: "The solutions from the initial states 1, 4, 16, and 100. Each one reaches 0 before the time pi, and the solutions from larger initial states reach 0 later, but never after pi."
is: [
  lyapunov_stable,
  attractive,
  asymptotically_stable,
  globally_asymptotically_stable,
  finite_time_stable,
  fixed_time_stable
]
why:
  lyapunov_stable: >-
    The origin of $\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)$ is Lyapunov stable, because $\abs{x(t)}$ decreases along every solution until it reaches $0$, so solutions that start near $0$ stay near $0$.
  attractive: >-
    The origin of $\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)$ is attractive, because every solution reaches $0$, at the time $2 \arctan \sqrt{\abs{x_0}}$.
  asymptotically_stable: >-
    The origin of $\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)$ is asymptotically stable, because it is Lyapunov stable and attractive.
  globally_asymptotically_stable: >-
    The origin of $\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)$ is globally asymptotically stable, because it is Lyapunov stable and the solution from every initial state reaches $0$.
  finite_time_stable: >-
    The origin of $\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)$ is finite-time stable, because the solution from $x_0$ reaches $0$ at the time $2 \arctan \sqrt{\abs{x_0}}$ and stays there.
  fixed_time_stable: |-
    The origin of $\dot{x} = -\operatorname{sign}(x) \bigl( \sqrt{\abs{x}} + \abs{x}^{3/2} \bigr)$ is fixed-time stable, because $\arctan$ is less than $\pi/2$, so the settling time from every initial state is less than $\pi$:

    $$T(x_0) = 2 \arctan \sqrt{\abs{x_0}} < \pi.$$

    Far from $0$, the term $\abs{x}^{3/2}$ pulls the state in faster than every linear term, and near $0$, the term $\sqrt{\abs{x}}$ finishes the convergence in finite time.
---
