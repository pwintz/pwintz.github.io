---
published: false
title: Hyperbolic Fixed Point (of a Map)
term: hyperbolic fixed point (of a map)
applies_to: fixed points of maps
levels:
  undergraduate:
    text: |-
      Consider a [continuously differentiable](/dictionary/definitions/continuously-differentiable) map $g : \reals^n \to \reals^n$ and a [fixed point](/dictionary/definitions/fixed-point) $\vect{x}^{\ast}$ of $g$, which is an [equilibrium](/dictionary/definitions/equilibrium) of the discrete-time dynamical system $\vect{x}_{k + 1} = g(\vect{x}_k)$.
      The fixed point $\vect{x}^{\ast}$ is called _hyperbolic_ if every [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of the [Jacobian matrix](/dictionary/definitions/jacobian) $D g(\vect{x}^{\ast})$ satisfies

      $$\abs{\lambda} \neq 1.$$
    figure:
      widget: hyperbolic-equilibrium
      aspect: 1 / 1
      params:
        time: discrete
      alt: "The orbits x₀, g(x₀), g(g(x₀)), … near a fixed point x* of a map g of the plane, for an example that the reader chooses: a hyperbolic one (a saddle, a sink, a spiral sink, a flipping saddle, or a nonlinear saddle) or one that is not hyperbolic (a rotation, a slow sink, a slow source, or a shear). For real eigenvalues, the figure shows the lines of eigenvectors of the Jacobian matrix at x*. A box gives the map, the Jacobian matrix at x*, its eigenvalues, and their absolute values, which all differ from 1 for the hyperbolic examples. The reader can drag the starts of the orbits."
properties:
  - |-
    The Hartman–Grobman theorem: if $D g(\vect{x}^{\ast})$ is [invertible](/dictionary/definitions/invertible-matrix), then near a hyperbolic fixed point, the [orbits](/dictionary/definitions/orbit) of $g$ are the orbits of its linearization $\vect{z} \mapsto D g(\vect{x}^{\ast}) \vect{z}$, moved by a [homeomorphism](/dictionary/definitions/homeomorphism).
  - |-
    A hyperbolic fixed point is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if every [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $D g(\vect{x}^{\ast})$ satisfies $\abs{\lambda} < 1$, and unstable otherwise.
  - |-
    A hyperbolic fixed point is isolated: some [neighborhood](/dictionary/definitions/neighborhood) of $\vect{x}^{\ast}$ contains no other fixed point of $g$.
  - |-
    A hyperbolic fixed point persists under small [perturbations](/dictionary/definitions/perturbation) of $g$: a nearby map has a nearby hyperbolic fixed point of the same type.
---
### Sinks, sources, and saddles

A hyperbolic fixed point is a _sink_ if every eigenvalue satisfies $\abs{\lambda} < 1$, a _source_ if every eigenvalue satisfies $\abs{\lambda} > 1$, and a _saddle_ if it has [eigenvalues](/dictionary/definitions/eigenvalue) of both kinds.
A negative eigenvalue makes the [orbits](/dictionary/definitions/orbit) jump from one side of $\vect{x}^{\ast}$ to the other at each step.

### Equilibria of differential equations

For a [differential equation](/dictionary/definitions/differential-equation) $\dot{\vect{x}} = f(\vect{x})$, a [hyperbolic equilibrium](/dictionary/definitions/hyperbolic-equilibrium) is defined by the condition $\operatorname{Re} \lambda \neq 0$ on the eigenvalues $\lambda$ of $D f(\vect{x}^{\ast})$ instead.
The two conditions agree: the flow $\varphi_t$ of the differential equation over a time $t > 0$ is a map with the fixed point $\vect{x}^{\ast}$, and the eigenvalues of its [Jacobian matrix](/dictionary/definitions/jacobian) at $\vect{x}^{\ast}$ are $e^{\lambda t}$, whose absolute values $e^{t \operatorname{Re} \lambda}$ differ from $1$ exactly when $\operatorname{Re} \lambda \neq 0$.
