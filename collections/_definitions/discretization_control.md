---
published: false
title: Discretization (of a Control System)
term: discretization
applies_to: continuous-time control systems
synonyms: [discrete-time model]
levels:
  undergraduate:
    text: |-
      Consider a continuous-time control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ and a sampling period $T > 0$.
      A _discretization_ of the system is a discrete-time system

      $$\vect{x}_{k + 1} = F(\vect{x}_k, \vect{u}_k)$$

      such that $\vect{x}_k$ is equal to, or approximates, the state $\vect{x}(k T)$ of the continuous-time system when the input is held at $\vect{u}_k$ for $k T \leq t < (k + 1) T$.
properties:
  - |-
    The _exact discretization_ of the linear system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with a [zero-order hold](/dictionary/definitions/zero-order-hold) is $\vect{x}_{k + 1} = A_d \vect{x}_k + B_d \vect{u}_k$, where

    $$A_d = e^{A T}, \qquad B_d = \left(\int_0^T e^{A \tau} \diff{\tau}\right) B.$$
  - |-
    If $A$ is [invertible](/dictionary/definitions/invertible-matrix), then $B_d = A\invs (e^{A T} - I) B$.
  - |-
    Each [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$ becomes the eigenvalue $e^{\lambda T}$ of $A_d$, so the exact discretization of an [asymptotically stable](/dictionary/definitions/asymptotically-stable) system is asymptotically stable (see [Schur-stable matrix](/dictionary/definitions/schur-stable-matrix)).
  - |-
    The discretization by the [forward Euler method](/dictionary/definitions/forward-euler-method) is

    $$\vect{x}_{k + 1} = \vect{x}_k + T f(\vect{x}_k, \vect{u}_k),$$

    which approximates the exact discretization for small $T$, but can be unstable when the continuous-time system is [asymptotically stable](/dictionary/definitions/asymptotically-stable) and $T$ is too large.
  - |-
    The _Tustin_ (or _bilinear_) transformation discretizes a [transfer function](/dictionary/definitions/transfer-function) $C(s)$ by substituting

    $$s = \frac{2}{T} \cdot \frac{z - 1}{z + 1},$$

    which maps the left half-plane onto the inside of the unit [circle](/dictionary/definitions/circle), so it preserves stability.
---
"Discretization" has other meanings, such as replacing a [differential equation](/dictionary/definitions/differential-equation) by a finite-difference scheme on a grid in numerical analysis.
For a control system, the discretization is usually in time only, and the exact discretization with a [zero-order hold](/dictionary/definitions/zero-order-hold) has no error at the sampling times.
