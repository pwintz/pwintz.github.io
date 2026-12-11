---
published: false
title: Contracting System
term: contracting (system)
applies_to: dynamical systems
synonyms: [infinitesimally contracting system, contractive system]
levels:
  graduate:
    text: |-
      Consider a system $\dot{\vect{x}} = f(t, \vect{x})$ on a [convex set](/dictionary/definitions/convex-set) $X \subseteq \reals^n$, where $f$ is [continuously differentiable](/dictionary/definitions/continuously-differentiable) in $\vect{x}$, a [norm](/dictionary/definitions/norm) $\norm{\cdot}$ on $\reals^n$, and a rate $c > 0$.
      The system is _contracting_ with the rate $c$ if, for every $t$ and every $\vect{x} \in X$, the [Jacobian](/dictionary/definitions/jacobian) of $f$ satisfies

      $$\mu\left(\frac{\partial f}{\partial \vect{x}}(t, \vect{x})\right) \leq -c,$$

      where $\mu$ is the _logarithmic norm_ (or _matrix measure_) of the norm:

      $$\mu(A) = \lim_{h \to 0^{+}} \frac{\norm{I + h A} - 1}{h}.$$
properties:
  - |-
    A system on a [convex set](/dictionary/definitions/convex-set) is contracting with the rate $c$ if and only if every two solutions $\vect{x}(t)$ and $\vect{z}(t)$ approach each other at least exponentially:

    $$\norm{\vect{x}(t) - \vect{z}(t)} \leq e^{-c t} \norm{\vect{x}(0) - \vect{z}(0)} \quad \text{for every } t \geq 0.$$

    So every contracting system is [incrementally stable](/dictionary/definitions/incrementally-stable).
  - |-
    For the [Euclidean norm](/dictionary/definitions/euclidean-norm), $\mu(A)$ is the largest [eigenvalue](/dictionary/definitions/eigenvalue) of $(A + A\trans)/2$.
    For the weighted [norm](/dictionary/definitions/norm) $\norm{\vect{x}}_P = \sqrt{\vect{x}\trans P \vect{x}}$, with $P$ [positive definite](/dictionary/definitions/positive-definite-matrix), the system is contracting with the rate $c$ if and only if, for every $t$ and $\vect{x}$,

    $$P \frac{\partial f}{\partial \vect{x}} + \frac{\partial f}{\partial \vect{x}}\trans P \preceq -2 c P.$$
  - |-
    If a [time-invariant](/dictionary/definitions/time-invariant) system is contracting on a closed [convex set](/dictionary/definitions/convex-set) that is [forward invariant](/dictionary/definitions/forward-invariant), then the system has exactly one [equilibrium](/dictionary/definitions/equilibrium) in the set, and the equilibrium is [globally](/dictionary/definitions/globally-asymptotically-stable) [exponentially stable](/dictionary/definitions/exponentially-stable) on the set.
  - |-
    If a contracting system is [periodic](/dictionary/definitions/periodic) in time, then the system has exactly one periodic solution, and every solution converges to the periodic solution (_entrainment_).
---
Contraction analysis for nonlinear systems was popularized by Lohmiller and Slotine (1998), who allowed a [metric](/dictionary/definitions/metric) $M(t, \vect{x})$ that depends on the state; the logarithmic [norm](/dictionary/definitions/norm) goes back to Lozinskii and Dahlquist (1958).

Several notions share the word "contraction":

- A _contraction mapping_ is a map $T$ on a [metric space](/dictionary/definitions/metric-space) with a Lipschitz constant less than $1$, which has exactly one [fixed point](/dictionary/definitions/fixed-point) by the Banach fixed-point theorem.
  The flow of a contracting system over a time $t > 0$ is a contraction mapping with the constant $e^{-c t}$.
- A _contractive set_ for $\dot{\vect{x}} = f(\vect{x})$ is a [forward invariant](/dictionary/definitions/forward-invariant) set such that every solution from the boundary of the set immediately moves into its interior.
  A contractive set is a property of a set, while a contracting system is a property of the whole system.
