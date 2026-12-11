---
published: false
title: Input–Output Linearization
term: input–output linearization
applies_to: nonlinear control systems with an output
synonyms: [input-output linearization, input–output feedback linearization]
levels:
  graduate:
    text: |-
      Consider a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$ with the [output](/dictionary/definitions/output-control-system) $y = h(\vect{x})$ and [relative degree](/dictionary/definitions/relative-degree) $r$.
      _Input–output linearization_ is the design of the [feedback](/dictionary/definitions/feedback)

      $$u = \frac{v - L_f^r h(\vect{x})}{L_g L_f^{r - 1} h(\vect{x})},$$

      which makes the response of the output to the new input $v$ linear:

      $$y^{(r)} = v.$$
properties:
  - |-
    With the outer loop $v = -k_0 y - k_1 \dot{y} - \cdots - k_{r - 1} y^{(r - 1)}$, where $s^r + k_{r - 1} s^{r - 1} + \cdots + k_0$ has every root in the left half-plane, the output converges to $0$.
  - |-
    The remaining $n - r$ states evolve by the [zero dynamics](/dictionary/definitions/zero-dynamics), which the feedback makes unobservable from the output.
    The [closed loop](/dictionary/definitions/closed-loop) is [asymptotically stable](/dictionary/definitions/asymptotically-stable) only if the system is [minimum phase](/dictionary/definitions/minimum-phase).
  - |-
    If $r = n$, then input–output linearization linearizes the whole state, as in [feedback linearization](/dictionary/definitions/feedback-linearizable).
  - |-
    Input–output linearization cancels the nonlinearities $L_f^r h$ and $L_g L_f^{r - 1} h$ exactly, so it needs an accurate model, and it can cancel nonlinearities that would have helped.
---
The coordinates $(h, L_f h, \dots, L_f^{r - 1} h)$, completed by $n - r$ more coordinates, put the system in its _normal form_.
