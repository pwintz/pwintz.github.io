---
published: false
title: Hyperbolic Equilibrium
term: hyperbolic equilibrium
applies_to: equilibria of differential equations
synonyms: [hyperbolic equilibrium point, hyperbolic fixed point (of a differential equation)]
levels:
  undergraduate:
    text: |-
      Consider a dynamical system $\dot{\vect{x}} = f(\vect{x})$, where $f$ is [continuously differentiable](/dictionary/definitions/continuously-differentiable), and an [equilibrium](/dictionary/definitions/equilibrium) $\vect{x}^{\ast}$ of the system.
      The equilibrium $\vect{x}^{\ast}$ is called _hyperbolic_ if every [eigenvalue](/dictionary/definitions/eigenvalue) of the [Jacobian matrix](/dictionary/definitions/jacobian) $D f(\vect{x}^{\ast})$ has a nonzero real part.
    figure:
      widget: hyperbolic-equilibrium
      aspect: 1 / 1
      alt: "The solutions near an equilibrium x* of a system in the plane, for an example that the reader chooses: a hyperbolic one (a saddle, a sink, a source, a spiral sink, a nonlinear saddle, or a pendulum with friction) or one that is not hyperbolic (a center, a slow spiral in, a slow spiral out, a saddle-node, a slow sink, or a line of equilibria). For real eigenvalues, the figure shows the lines of eigenvectors of the Jacobian matrix at x*. A box gives the system, the Jacobian matrix at x*, its eigenvalues, and their real parts, which are all nonzero for the hyperbolic examples. The reader can drag the starts of the solutions."
properties:
  - |-
    The Hartman–Grobman theorem: near a hyperbolic equilibrium, the solutions of $\dot{\vect{x}} = f(\vect{x})$ are the solutions of the linearization $\dot{\vect{z}} = D f(\vect{x}^{\ast}) \vect{z}$, moved by a [homeomorphism](/dictionary/definitions/homeomorphism).
  - |-
    A hyperbolic equilibrium is [asymptotically stable](/dictionary/definitions/asymptotically-stable) if every [eigenvalue](/dictionary/definitions/eigenvalue) of $D f(\vect{x}^{\ast})$ has a negative real part, and unstable otherwise.
  - |-
    A hyperbolic equilibrium is isolated: some [neighborhood](/dictionary/definitions/neighborhood) of $\vect{x}^{\ast}$ contains no other [equilibrium](/dictionary/definitions/equilibrium).
  - |-
    A hyperbolic equilibrium persists under small [perturbations](/dictionary/definitions/perturbation) of $f$: a nearby system has a nearby hyperbolic equilibrium of the same type.
---
### Why "hyperbolic"

For a hyperbolic equilibrium, the linearization decides the stability and the shape of the solutions nearby.
At a _nonhyperbolic_ [equilibrium](/dictionary/definitions/equilibrium), where some eigenvalue has zero real part, the linearization cannot decide stability, and higher-order terms of $f$ matter.
The name comes from the hyperbolas traced by the solutions near a saddle, such as those of $\dot{x} = x$, $\dot{y} = -y$, which satisfy $x y = \text{constant}$.

### Saddles, sinks, and sources

A hyperbolic equilibrium is a _sink_ if every eigenvalue has a negative real part, a _source_ if every eigenvalue has a [positive real](/dictionary/definitions/positive-real) part, and a _saddle_ if it has [eigenvalues](/dictionary/definitions/eigenvalue) of both signs.
[Bifurcations](/dictionary/definitions/bifurcation) of an equilibrium occur only where it is nonhyperbolic.

### Fixed points of maps

For a map $g$, a [hyperbolic fixed point](/dictionary/definitions/hyperbolic-fixed-point) is defined by the condition $\abs{\lambda} \neq 1$ on the eigenvalues $\lambda$ of the Jacobian matrix $D g(\vect{x}^{\ast})$ instead.
The two conditions agree: the flow $\varphi_t$ of $\dot{\vect{x}} = f(\vect{x})$ over a time $t > 0$ maps $\vect{x}^{\ast}$ to itself, and the eigenvalues of its [Jacobian matrix](/dictionary/definitions/jacobian) at $\vect{x}^{\ast}$ are $e^{\lambda t}$ for the eigenvalues $\lambda$ of $D f(\vect{x}^{\ast})$.
Since $\abs{e^{\lambda t}} = e^{t \operatorname{Re} \lambda}$, the equilibrium $\vect{x}^{\ast}$ is hyperbolic if and only if it is a hyperbolic fixed point of $\varphi_t$.
