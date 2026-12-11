---
published: false
title: Zero Dynamics
term: zero dynamics
applies_to: control systems with an output
levels:
  graduate:
    text: |-
      Consider a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$ with the [output](/dictionary/definitions/output-control-system) $y = h(\vect{x})$ and [relative degree](/dictionary/definitions/relative-degree) $r < n$ at an [equilibrium](/dictionary/definitions/equilibrium) $\vect{x}_0$ such that $h(\vect{x}_0) = 0$.
      The _zero dynamics_ of the system are the dynamics of the state when the input holds the output at $0$.
      The zero dynamics evolve on the set

      $$Z = \setdef{\vect{x} \suchthat h(\vect{x}) = L_f h(\vect{x}) = \cdots = L_f^{r - 1} h(\vect{x}) = 0}$$

      under the input

      $$u^{\ast}(\vect{x}) = -\frac{L_f^r h(\vect{x})}{L_g L_f^{r - 1} h(\vect{x})}.$$
properties:
  - |-
    In the _normal form_ coordinates $(\vect{\xi}, \vect{\eta})$, where $\vect{\xi} = (h, L_f h, \dots, L_f^{r - 1} h)$ and $\vect{\eta}$ has $n - r$ entries, the zero dynamics are

    $$\dot{\vect{\eta}} = q(\vect{0}, \vect{\eta}).$$
  - |-
    For a linear system, the [eigenvalues](/dictionary/definitions/eigenvalue) of the zero dynamics are the [zeros](/dictionary/definitions/transmission-zero) of the [transfer function](/dictionary/definitions/transfer-function).
    This is the reason for the name.
  - |-
    A system is [minimum phase](/dictionary/definitions/minimum-phase) if the [equilibrium](/dictionary/definitions/equilibrium) of its zero dynamics is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
  - |-
    [Input–output linearization](/dictionary/definitions/input-output-linearization) makes the zero dynamics unobservable from the output, so the [closed loop](/dictionary/definitions/closed-loop) can be [asymptotically stable](/dictionary/definitions/asymptotically-stable) only if the zero dynamics are stable.
---
In bipedal walking, the set $Z$ for outputs of [relative degree](/dictionary/definitions/relative-degree) $2$, $\setdef{\vect{x} \suchthat h(\vect{x}) = 0,\ L_f h(\vect{x}) = 0}$, is called the _zero dynamics manifold_.
