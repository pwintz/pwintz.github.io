---
published: false
title: Positive Real vs. Strictly Positive Real
kind: hierarchy
areas: [control]
summary: >
  Positive realness is the frequency-domain form of [passivity](/dictionary/definitions/passive) for linear systems: the [Nyquist plot](/dictionary/definitions/nyquist-plot) of a positive real [transfer function](/dictionary/definitions/transfer-function) stays in the closed right half-plane.
  A [positive real](/dictionary/definitions/positive-real) transfer function can have simple poles on the imaginary axis, such as the pole $0$ of the integrator $1/s$, which stores [energy](/dictionary/definitions/energy) without dissipating it.
  A [strictly positive real](/dictionary/definitions/strictly-positive-real) transfer function stays positive real after its poles are moved to the right by some $\varepsilon > 0$, so its poles have negative real parts, and its [minimal realizations](/dictionary/definitions/minimal-realization) are [strictly passive](/dictionary/definitions/strictly-passive): they dissipate energy.
relation: strictly positive real ⊂ positive real
terms:
  - positive_real
  - strictly_positive_real
examples:
  - example: first_order_lag_xdot_eq_minus_x_plus_u_y_eq_x
  - example: integrator_xdot_eq_u_y_eq_x
    why: >-
      The integrator $1/s$ is positive real but not strictly positive real: its pole $0$ is on the imaginary axis, which positive realness allows for a simple pole with a positive residue, but moving the pole to the right by $\varepsilon$, as in $1/(s - \varepsilon)$, puts the pole in the right half-plane.
  - example: g_s_eq_1_over_s_plus_1_squared
    why: >-
      The transfer function $G(s) = 1/(s + 1)^2$ is stable but neither positive real nor strictly positive real, because its relative degree $2$ lets its phase pass $-90^{\circ}$: $\operatorname{Re}\bigl(G(i \omega)\bigr) < 0$ for $\omega > 1$.
see_also:
  - types_of_dynamic_passivity
  - passive_vs_input_to_state_stable
---
## Notes

### Passivity

By the [Kalman–Yakubovich–Popov lemma](/dictionary/definitions/kyp-lemma), a minimal realization $\dot{\vect{x}} = A \vect{x} + B u$, $y = C \vect{x} + D u$ of a [positive real](/dictionary/definitions/positive-real) [transfer function](/dictionary/definitions/transfer-function) has a [storage function](/dictionary/definitions/storage-function) $V(\vect{x}) = \frac{1}{2} \vect{x}\trans P \vect{x}$, with $P \succ 0$, such that

$$\dot{V} \leq u\trans y,$$

so the stored [energy](/dictionary/definitions/energy) grows by no more than the energy supplied, and the system is [passive](/dictionary/definitions/passive).
For a strictly positive real transfer function, there is also a number $\varepsilon > 0$ such that

$$\dot{V} \leq u\trans y - \varepsilon V,$$

so the system dissipates energy at a rate proportional to the energy stored, and the system is [strictly passive](/dictionary/definitions/strictly-passive).

### Why strictness matters

The negative feedback connection of two passive systems is passive, but the connection need not be [asymptotically stable](/dictionary/definitions/asymptotically-stable): two integrators $1/s$ in a loop oscillate forever.
If one transfer function in the loop is positive real and the other is strictly positive real, and both are given by [minimal realizations](/dictionary/definitions/minimal-realization), then the origin of the feedback connection is asymptotically stable.
For this reason, the error equations of [adaptive controllers](/dictionary/definitions/adaptive-control) are designed to be strictly positive real.

### Conflicting definitions

Some books require a strictly positive real transfer function $G$ to satisfy $\operatorname{Re}\bigl(G(i \omega)\bigr) \geq \delta > 0$ for every $\omega$, which excludes the first-order lag $1/(s + 1)$, whose real part $1/(1 + \omega^2)$ tends to $0$ as $\omega \to \infty$.
The [strictly positive real](/dictionary/definitions/strictly-positive-real) page lists the variants.
