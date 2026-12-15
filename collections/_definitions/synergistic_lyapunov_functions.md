---
published: false
# TODO: Check the definition against Mayhew, Sanfelice, and Teel, "Synergistic Lyapunov functions and backstepping hybrid feedbacks" (ACC 2011), especially the set on which the synergy gap is required.
title: Synergistic Lyapunov Functions
term: synergistic Lyapunov functions
applies_to: hybrid feedback design
synonyms: [synergistic Lyapunov function, synergistic family of Lyapunov functions]
levels:
  graduate:
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$, a [compact](/dictionary/definitions/compact) set $\mathcal{A}$ to be stabilized, and a finite set $Q$ of indices.
      For each $q \in Q$, consider a function $V_q$ that is [positive definite](/dictionary/definitions/positive-definite-function) with respect to $\mathcal{A}$, and a [feedback](/dictionary/definitions/feedback) $\kappa_q$ such that $V_q$ does not increase along the solutions of $\dot{\vect{x}} = f\bigl(\vect{x}, \kappa_q(\vect{x})\bigr)$.
      The family $\setdef{V_q \suchthat q \in Q}$ is _synergistic_ with the gap $\delta > 0$ if, at every point $\vect{x} \notin \mathcal{A}$ where a solution of $\dot{\vect{x}} = f\bigl(\vect{x}, \kappa_q(\vect{x})\bigr)$ can stay without decreasing $V_q$, some function in the family is smaller than $V_q$ by more than $\delta$:

      $$V_q(\vect{x}) - \min_{p \in Q} V_p(\vect{x}) > \delta.$$
    caveat: |-
      The points where a solution can stay without decreasing $V_q$ are the points of the largest weakly [invariant](/dictionary/definitions/invariant) [subset](/dictionary/definitions/subset) of $\setdef{\vect{x} \suchthat \nabla V_q(\vect{x}) \cdot f\bigl(\vect{x}, \kappa_q(\vect{x})\bigr) = 0}$, as in [LaSalle's invariance principle](/dictionary/definitions/lasalle-invariance-principle).
properties:
  - |-
    A synergistic family gives a [hybrid](/dictionary/definitions/hybrid-system) feedback that makes $\mathcal{A} \times Q$ [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable), robustly to small [measurement noise](/dictionary/definitions/measurement-noise).
---
Synergistic Lyapunov functions were introduced by Christopher Mayhew, Ricardo Sanfelice, and Andrew Teel (2011), building on synergistic potential functions for the attitude of rigid bodies (Mayhew and Teel).
"Synergistic" refers to the functions working together: each covers the points where another one gets stuck.

### The Hybrid Feedback

The hybrid feedback given by a synergistic family has the logic state $q$, and it

1. flows with the input $\vect{u} = \kappa_q(\vect{x})$ while $V_q(\vect{x}) - \min_{p \in Q} V_p(\vect{x}) \leq \delta$, and
2. jumps to an index $q^{+}$ that minimizes $V_p(\vect{x})$ over $p \in Q$ when $V_q(\vect{x}) - \min_{p \in Q} V_p(\vect{x}) \geq \delta$.

### Topological Obstructions

Synergistic families overcome _topological obstructions_: on a [manifold](/dictionary/definitions/manifold) such as the [circle](/dictionary/definitions/circle) or the set of [rotations](/dictionary/definitions/rotation) $SO(3)$, no continuous feedback makes a point [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable), and every [continuously differentiable](/dictionary/definitions/continuously-differentiable) potential function has critical points other than its minimum, which a single [gradient](/dictionary/definitions/gradient) feedback cannot escape.
For example, see [the synergistic pair $V_1(\theta) = 1 - \cos\theta$ and $V_2(\theta) = 1 - \cos\bigl(\theta + \tfrac{1}{2}(1 - \cos\theta)\bigr)$ for $\dot{\theta} = u$ on the circle](/dictionary/examples/the-synergistic-pair-v1-eq-1-minus-cos-theta-and-v2-for-dot-theta-eq-u).

### Hysteresis

The gap $\delta$ creates hysteresis: after a jump, the active function is the smallest one, and another jump happens only after the active function exceeds the smallest one by $\delta$.
Switching to the smallest function without a gap is not robust, because arbitrarily small [measurement noise](/dictionary/definitions/measurement-noise) can make the feedback switch back and forth at a point where two functions are equal.

### Backstepping

Synergistic Lyapunov functions combine with [backstepping](/dictionary/definitions/backstepping) to design hybrid feedbacks for systems with more integrators, such as rigid bodies controlled by torques.
