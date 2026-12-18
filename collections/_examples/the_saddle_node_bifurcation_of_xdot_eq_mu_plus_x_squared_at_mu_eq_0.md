---
published: false
title: 'The saddle-node bifurcation of $\dot{x} = \mu + x^2$ at $\mu = 0$'
level: undergraduate
description: >-
  The one-dimensional system $\dot{x} = \mu + x^2$ with the parameter $\mu$, as $\mu$ passes through $0$.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    var: m
    var_tex: '\mu'
    y_var: 'x'
    x: [-2, 1.5]
    y: [-1.8, 1.8]
    curves:
      - { f: "-sqrt(-m)", from: -2, to: 0, key: '\text{stable equilibrium}' }
      - { f: "sqrt(-m)", from: -2, to: 0, dash: true, color: 1, key: '\text{unstable equilibrium}' }
  alt: "The bifurcation diagram of x-dot equals mu plus x squared: for mu less than 0, a stable equilibrium at minus the square root of minus mu and an unstable equilibrium at the square root of minus mu; the two equilibria meet at the origin when mu equals 0, and there are no equilibria for mu greater than 0."
is: [bifurcation]
why:
  bifurcation: >-
    The system $\dot{x} = \mu + x^2$ has a bifurcation at $\mu = 0$, because the number of equilibria changes there.
    For $\mu < 0$, the equilibria are $x = \pm \sqrt{-\mu}$, and $-\sqrt{-\mu}$ is stable and $\sqrt{-\mu}$ is unstable.
    At $\mu = 0$, they merge into $x = 0$, which is not hyperbolic, because the derivative of $\mu + x^2$ with respect to $x$ is $2x = 0$ there.
    For $\mu > 0$, $\dot{x} > 0$ everywhere, so there is no equilibrium, and every solution increases.
---
