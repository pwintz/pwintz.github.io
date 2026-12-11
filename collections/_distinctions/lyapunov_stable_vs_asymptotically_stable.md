---
published: false
title: Lyapunov Stable vs. Asymptotically Stable
kind: hierarchy
areas: [dynamics, control]
summary: >
  [Lyapunov stability](/dictionary/definitions/lyapunov-stable) and asymptotic stability describe how the solutions of a dynamical system behave near an [equilibrium](/dictionary/definitions/equilibrium).
  A Lyapunov stable equilibrium keeps the solutions that start near it near it, and an [asymptotically stable](/dictionary/definitions/asymptotically-stable) equilibrium also draws those solutions into itself.
  Converging is not enough for asymptotic stability: the solutions must also stay near the equilibrium on the way.
relation: asymptotically stable ⊂ Lyapunov stable
terms:
  - lyapunov_stable
  - asymptotically_stable
examples_note: >-
  Each row is about the equilibrium at $0$ (or $\theta = 0$) of the given system, unless the title names another equilibrium.
examples:
  - example: xdot_eq_0
  - example: xdot_eq_minus_x
  - example: the_equilibrium_0_0_of_the_harmonic_oscillator_xdot_eq_y_ydot_eq_minus_x
    why: >-
      The equilibrium $(0, 0)$ of the harmonic oscillator $\dot{x} = y$, $\dot{y} = -x$ is Lyapunov stable but not asymptotically stable: the solutions circle $(0, 0)$ forever, so they stay close to it without converging to it.
  - example: the_equilibrium_0_0_of_the_damped_oscillator_xdot_eq_y_ydot_eq_minus_x_minus_y
  - example: dot_theta_eq_1_minus_cos_theta_on_the_circle
  - example: the_equilibrium_1_0_of_rdot_eq_r_1_minus_r_thetadot_eq_1_minus_cos_theta
    why: >-
      The equilibrium $(1, 0)$ of $\dot{r} = r (1 - r)$, $\dot{\theta} = 1 - \cos \theta$ is neither Lyapunov stable nor asymptotically stable, even though every solution that does not start at the origin converges to it: the solutions that start just above $(1, 0)$ go around the unit circle before they converge.
see_also:
  - types_of_dynamic_stability
  - types_of_lyapunov_functions
figures:
  stable:
    widget: plane
    aspect: 1 / 1
    params:
      x: [-1.8, 1.8]
      y: [-1.8, 1.8]
      field: ["y", "-x"]
      shapes:
        - { circle: [0, 0, 1.3], color: 1, label: '\varepsilon', label_at: [0.919, 0.919], label_side: ne }
        - { circle: [0, 0, 0.8], color: 2, dash: true, label: '\delta', label_at: [0.566, 0.566], label_side: ne }
        - { trajectory: [0.5, 0.4], t: 6.3 }
        - { point: [0, 0] }
    caption: |-
      The vector field of the harmonic oscillator $\dot{x} = y$, $\dot{y} = -x$, the circles of radius $\varepsilon$ (orange) and $\delta$ (green) about the equilibrium $(0, 0)$, and a solution that starts within $\delta$ of $(0, 0)$ (blue).
    alt: "The vector field of the harmonic oscillator, two circles about the equilibrium at the origin, with radii epsilon and delta, and a solution that starts within delta of the origin and goes around the origin forever, staying within epsilon."
  asymptotic:
    widget: plane
    aspect: 1 / 1
    params:
      x: [-1.8, 1.8]
      y: [-1.8, 1.8]
      field: ["y", "-x - y"]
      shapes:
        - { circle: [0, 0, 1.3], color: 1, label: '\varepsilon', label_at: [0.919, 0.919], label_side: ne }
        - { circle: [0, 0, 0.8], color: 2, dash: true, label: '\delta', label_at: [0.566, 0.566], label_side: ne }
        - { trajectory: [-0.3, 0.7], t: 15 }
        - { point: [0, 0] }
    caption: |-
      The vector field of the damped oscillator $\dot{x} = y$, $\dot{y} = -x - y$, the circles of radius $\varepsilon$ (orange) and $\delta$ (green) about the equilibrium $(0, 0)$, and a solution that starts within $\delta$ of $(0, 0)$ (blue).
    alt: "The vector field of the damped oscillator, two circles about the equilibrium at the origin, with radii epsilon and delta, and a solution that starts within delta of the origin and spirals into the origin, staying within epsilon."
  attractive:
    widget: plane
    aspect: 1 / 1
    params:
      x: [-1.6, 1.8]
      y: [-1.7, 1.7]
      field: ["(1 - sqrt(x^2 + y^2)) x - y (1 - x / sqrt(x^2 + y^2))", "(1 - sqrt(x^2 + y^2)) y + x (1 - x / sqrt(x^2 + y^2))"]
      shapes:
        - { circle: [1, 0, 0.65], color: 1, label: '\varepsilon', label_at: [1.460, 0.460], label_side: ne }
        - { circle: [1, 0, 0.3], color: 2, dash: true, label: '\delta', label_at: [1.212, -0.212], label_side: se }
        - { trajectory: [0.969, 0.247], t: 25 }
        - { point: [1, 0] }
    caption: |-
      The vector field of $\dot{r} = r (1 - r)$, $\dot{\theta} = 1 - \cos \theta$ in polar coordinates, the circles of radius $\varepsilon$ (orange) and $\delta$ (green) about the equilibrium $(1, 0)$, and a solution that starts within $\delta$ of $(1, 0)$ (blue).
    alt: "The vector field, two circles about the equilibrium at (1, 0), with radii epsilon and delta, and a solution that starts within delta of the equilibrium, leaves the circle of radius epsilon, goes all the way around the unit circle, and returns to the equilibrium."
---
## Notes

### Staying close

An [equilibrium](/dictionary/definitions/equilibrium) $x^{\ast}$ is [Lyapunov stable](/dictionary/definitions/lyapunov-stable) if, for every [radius](/dictionary/definitions/radius) $\varepsilon > 0$, there is a radius $\delta > 0$ such that every solution that starts within $\delta$ of $x^{\ast}$ stays within $\varepsilon$ of $x^{\ast}$.
For the harmonic oscillator, each solution goes around a [circle](/dictionary/definitions/circle) about $(0, 0)$, so every $\delta \leq \varepsilon$ works.

{% include dictionary-figure.html name="stable" %}

The solutions of the harmonic oscillator never get closer to $(0, 0)$, so $(0, 0)$ is Lyapunov stable but not asymptotically stable.

### Staying close and converging

An equilibrium is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if it is Lyapunov stable and every solution that starts close enough to it converges to it.
Friction in the damped oscillator makes the solutions spiral into $(0, 0)$.

{% include dictionary-figure.html name="asymptotic" %}

### Converging without staying close

Convergence alone does not make an equilibrium asymptotically stable.
For the system below, every solution that does not start at the origin converges to $(1, 0)$, but the solutions that start just above $(1, 0)$ go around the unit circle first, so no $\delta$ keeps them within $\varepsilon$ of $(1, 0)$.

{% include dictionary-figure.html name="attractive" %}

The equilibrium $(1, 0)$ is [attractive](/dictionary/definitions/attractive) but not Lyapunov stable, so it is not asymptotically stable.

### Linear systems

For a linear system $\dot{\vect{x}} = A \vect{x}$, the origin is asymptotically stable if and only if $A$ is [Hurwitz](/dictionary/definitions/hurwitz-matrix).
The origin is Lyapunov stable if and only if every [eigenvalue](/dictionary/definitions/eigenvalue) of $A$ has nonpositive real part, and every eigenvalue with zero real part has equal algebraic and geometric multiplicities.
A linear system whose origin is Lyapunov stable but not asymptotically stable, like the harmonic oscillator, is called _marginally stable_.

### Lyapunov functions

A [Lyapunov function](/dictionary/definitions/lyapunov-function) $V$ that does not increase along solutions, $\dot{V} \leq 0$, proves Lyapunov stability.
A Lyapunov function that decreases along every solution other than the equilibrium, $\dot{V} < 0$, proves asymptotic stability, and so does $\dot{V} \leq 0$ together with [LaSalle's invariance principle](/dictionary/definitions/lasalle-invariance-principle) when no other solution stays where $\dot{V} = 0$.
The [energy](/dictionary/definitions/energy) of the damped oscillator is such a function: $\dot{E} = -y^2$ is zero on the $x$-axis, but no solution other than $(0, 0)$ stays on the $x$-axis.
