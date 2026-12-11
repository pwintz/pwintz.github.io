---
published: false
title: Positive Real Transfer Function
term: positive real
applies_to: transfer functions
synonyms: [PR]
levels:
  undergraduate:
    context: systems with one input and one output
    text: |-
      Consider a proper rational [transfer function](/dictionary/definitions/transfer-function) $G(s)$ with real coefficients.
      The transfer function $G$ is _positive real_ if

      1. every [pole](/dictionary/definitions/pole) of $G$ has real part less than or equal to $0$,
      2. $\operatorname{Re}\bigl(G(i \omega)\bigr) \geq 0$ for every real $\omega$ such that $i \omega$ is not a pole of $G$, and
      3. every pole $i \omega_0$ of $G$ on the imaginary axis is simple, and its residue $\lim_{s \to i \omega_0} (s - i \omega_0) G(s)$ is real and positive.
  graduate:
    context: square transfer matrices (Khalil)
    text: |-
      Consider a $p \times p$ matrix $G(s)$ of proper rational [transfer functions](/dictionary/definitions/transfer-function) with real coefficients.
      The transfer matrix $G$ is _positive real_ if

      1. every pole of every entry of $G$ has real part less than or equal to $0$,
      2. the matrix $G(i \omega) + G(-i \omega)\trans$ is [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) for every real $\omega$ such that $i \omega$ is not a pole of an entry of $G$, and
      3. every pole $i \omega_0$ of an entry of $G$ on the imaginary axis is simple, and the residue matrix $\lim_{s \to i \omega_0} (s - i \omega_0) G(s)$ is positive semidefinite and Hermitian.
properties:
  - |-
    A [transfer function](/dictionary/definitions/transfer-function) $G$ with one input and one output is positive real if and only if $G$ has no poles in the open right half-plane and $\operatorname{Re}\bigl(G(s)\bigr) \geq 0$ for every $s$ such that $\operatorname{Re}(s) > 0$.
  - |-
    If $G$ is positive real and $(A, B, C, D)$ is a [minimal realization](/dictionary/definitions/minimal-realization) of $G$, then the system is [passive](/dictionary/definitions/passive).
  - |-
    The [Nyquist plot](/dictionary/definitions/nyquist-plot) of a positive real [transfer function](/dictionary/definitions/transfer-function) lies in the closed right half-plane, so its [phase](/dictionary/definitions/phase-wave) stays between $-90^{\circ}$ and $90^{\circ}$, and its [relative degree](/dictionary/definitions/relative-degree) is $-1$, $0$, or $1$.
  - |-
    The [Kalman–Yakubovich–Popov lemma](/dictionary/definitions/kyp-lemma) characterizes positive real [transfer functions](/dictionary/definitions/transfer-function) by a linear matrix inequality on a [state-space realization](/dictionary/definitions/state-space-realization).
  - |-
    The integrator $1/s$ is positive real but not [strictly positive real](/dictionary/definitions/strictly-positive-real).
    For example, see [the integrator $\dot{x} = u$, $y = x$](/dictionary/examples/integrator-xdot-eq-u-y-eq-x).
---
Positive real functions come from the theory of electrical networks: Otto Brune showed in 1931 that the [impedance](/dictionary/definitions/impedance) of a circuit of resistors, capacitors, inductors, and transformers is a positive real function, and that every positive real function is the impedance of such a circuit.
The name describes the two conditions: $G(s)$ is real for real $s$, and $G(s)$ has positive real part for $s$ in the right half-plane.
