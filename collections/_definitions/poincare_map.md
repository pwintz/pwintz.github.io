---
published: false
title: Poincaré Map
term: Poincaré map
applies_to: dynamical systems
synonyms: [first return map, first recurrence map, '$P$']
levels:
  undergraduate:
    context: ordinary differential equations
    text: |-
      Consider a dynamical system $\dot{x} = f(x)$ on $\reals^n$, with a [periodic orbit](/dictionary/definitions/periodic-orbit) $\gamma$, and a surface $\Sigma$ of [dimension](/dictionary/definitions/dimension-manifold) $n - 1$, called a _Poincaré section_, that crosses $\gamma$ at a point $x^{\ast}$ without being tangent to $\gamma$.
      The _Poincaré map_ of the system on $\Sigma$ is the map $P$ that sends each point $x$ of $\Sigma$ near $x^{\ast}$ to the point where the solution from $x$ next crosses $\Sigma$:

      $$P(x) = \varphi(\tau(x), x),$$

      where $\varphi(t, x)$ is the solution at time $t$ that starts at $x$, and $\tau(x) > 0$ is the first time when that solution returns to $\Sigma$.
    figure:
      widget: poincare-map
      aspect: 1 / 1
      params:
        system: in
        x0: 0.2
      alt: "The vector field of ṙ = r(1 − r^2)/10, θ̇ = 1, whose periodic orbit γ is the unit circle, a Poincaré section Σ, a segment from the origin, and an animation of the solution from a point x_0 of Σ, which crosses Σ at x_1 = P(x_0), x_2 = P(x_1), and so on, approaching the point x* where γ crosses Σ. The reader drags x_0 along Σ, turns Σ, and chooses the system: solutions that spiral toward γ, which is asymptotically stable since P′(x*) ≈ 0.28 < 1; solutions that spiral away from γ, which isn't; or circles, all periodic orbits, where P(x) = x."
properties:
  # TODO: Link continuous-time system and discrete-time system once they have pages.
  - |-
    The point $x^{\ast}$ where $\gamma$ crosses $\Sigma$ is a [fixed point](/dictionary/definitions/fixed-point) of the Poincaré map: $P(x^{\ast}) = x^{\ast}$.
    Each [periodic orbit](/dictionary/definitions/periodic-orbit) that crosses $\Sigma$ once corresponds to a fixed point of $P$.
  - |-
    If every eigenvalue of the [Jacobian](/dictionary/definitions/jacobian) matrix of $P$ at $x^{\ast}$ has absolute value less than $1$, then the [periodic orbit](/dictionary/definitions/periodic-orbit) $\gamma$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
    These [eigenvalues](/dictionary/definitions/eigenvalue) are the _Floquet multipliers_ of $\gamma$, other than the multiplier $1$ along $\gamma$.
  - |-
    The Poincaré map turns a continuous-time system in $\reals^n$ into a discrete-time system $x_{k + 1} = P(x_k)$ in a space of [dimension](/dictionary/definitions/dimension-manifold) $n - 1$.
    For example, see [the Poincaré map of $\dot{r} = r (1 - r^2) / 10$, $\dot{\theta} = 1$ on the positive $x$-axis](/dictionary/examples/the-poincare-map-of-rdot-eq-r-1-minus-r-2-over-10).
---
For a system $\dot{x} = f(t, x)$ whose right side is [periodic](/dictionary/definitions/periodic) in $t$ with period $T$, the map that sends $x(0)$ to $x(T)$, called the _stroboscopic map_ or _time-$T$ map_, is also often called the Poincaré map; it is the Poincaré map of the system on the section $t = 0$ in the extended state space of the points $(t, x)$, with $t$ taken modulo $T$.
