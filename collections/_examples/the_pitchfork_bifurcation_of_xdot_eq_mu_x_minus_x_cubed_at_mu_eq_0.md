---
published: false
title: 'The pitchfork bifurcation of $\dot{x} = \mu x - x^3$ at $\mu = 0$'
level: undergraduate
description: >-
  The one-dimensional system $\dot{x} = \mu x - x^3$ with the parameter $\mu$, as $\mu$ passes through $0$.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    var: m
    var_tex: '\mu'
    y_var: 'x'
    x: [-2, 2]
    y: [-1.8, 1.8]
    curves:
      - { f: "0", from: -2, to: 0, key: '\text{stable equilibrium}' }
      - { f: "sqrt(m)", from: 0, to: 2, same: true }
      - { f: "-sqrt(m)", from: 0, to: 2, same: true }
      - { f: "0", from: 0, to: 2, dash: true, color: 1, key: '\text{unstable equilibrium}' }
  alt: "The bifurcation diagram of x-dot equals mu x minus x cubed: for mu less than 0, the only equilibrium is the stable equilibrium 0; for mu greater than 0, the equilibrium 0 is unstable, and two stable equilibria at plus and minus the square root of mu branch off from it."
is: [bifurcation]
why:
  bifurcation: >-
    The system $\dot{x} = \mu x - x^3$ has a bifurcation at $\mu = 0$, because the number of equilibria and the stability of $x = 0$ change there.
    For $\mu \leq 0$, the only equilibrium is $x = 0$, and it is stable.
    For $\mu > 0$, the equilibrium $x = 0$ is unstable, because the derivative of $\mu x - x^3$ at $0$ is $\mu > 0$, and the two new equilibria $x = \pm \sqrt{\mu}$ are stable.
---
