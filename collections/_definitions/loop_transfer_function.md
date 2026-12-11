---
published: false
title: Loop Transfer Function
term: loop transfer function
applies_to: feedback loops
synonyms: [loop gain, open-loop transfer function, '$L(s)$']
levels:
  undergraduate:
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) loop in which a [controller](/dictionary/definitions/controller) with the [transfer function](/dictionary/definitions/transfer-function) $C(s)$ drives a plant with the transfer function $P(s)$, and the output of the plant is subtracted from the reference to give the error that the controller receives.
      The _loop transfer function_ of the loop is the product of the transfer functions around the loop:

      $$L(s) = P(s) C(s).$$
properties:
  - |-
    The [closed-loop](/dictionary/definitions/closed-loop) [poles](/dictionary/definitions/pole) are the roots of the characteristic equation

    $$1 + L(s) = 0,$$

    unless a pole of $P$ with nonnegative real part cancels a zero of $C$ (or the other way around).
  - |-
    The [Nyquist criterion](/dictionary/definitions/nyquist-criterion), the [gain margin](/dictionary/definitions/gain-margin), and the [phase margin](/dictionary/definitions/phase-margin) predict the stability of the [closed loop](/dictionary/definitions/closed-loop) from the [frequency response](/dictionary/definitions/frequency-response) $L(i \omega)$ of the [open loop](/dictionary/definitions/open-loop).
  - |-
    The [sensitivity function](/dictionary/definitions/sensitivity-function) and the [complementary sensitivity function](/dictionary/definitions/complementary-sensitivity-function) are

    $$S(s) = \frac{1}{1 + L(s)}, \qquad T(s) = \frac{L(s)}{1 + L(s)}.$$
  - |-
    If a sensor with the [transfer function](/dictionary/definitions/transfer-function) $H(s)$ is in the feedback path, then the loop transfer function is $L(s) = P(s) C(s) H(s)$.
---
"Loop gain" sometimes means the loop transfer function, sometimes its magnitude $\abs{L(i \omega)}$, and sometimes the scalar gain $K$ in the [root locus](/dictionary/definitions/root-locus) equation $1 + K L(s) = 0$.
"Open-loop transfer function" usually means $L(s)$, but some books use it for the plant $P(s)$ alone.

A loop is said to be of _type_ $k$ if $L(s)$ has $k$ poles at $s = 0$ (see [steady-state error](/dictionary/definitions/steady-state-error)).

For systems with several inputs and outputs, $P C$ and $C P$ are different matrices, so the loop transfer function at the plant's output, $P C$, differs from the loop transfer function at the plant's input, $C P$.
