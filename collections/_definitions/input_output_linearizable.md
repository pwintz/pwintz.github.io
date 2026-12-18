---
published: false
title: Input–Output Linearizable System
term: input–output linearizable
applies_to: control systems with outputs
synonyms: [input-output linearizable, input–output feedback linearizable]
levels:
  graduate:
    text: |-
      Consider a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$ with the [output](/dictionary/definitions/output-control-system) $y = h(\vect{x})$.
      The system is _input–output linearizable_ (on a region) if a static [state feedback](/dictionary/definitions/state-feedback) $u = \alpha(\vect{x}) + \beta(\vect{x}) v$, with $\beta(\vect{x}) \neq 0$, makes the response of the output to the new input $v$ linear:

      $$y^{(r)} = v$$

      for some positive [integer](/dictionary/definitions/integer) $r$.
properties:
  - |-
    A single-input, single-output system is input–output linearizable on a region if and only if it has a well-defined [relative degree](/dictionary/definitions/relative-degree) $r$ there, and then the feedback is the [input–output linearization](/dictionary/definitions/input-output-linearization) $u = (v - L_f^r h(\vect{x})) / (L_g L_f^{r - 1} h(\vect{x}))$.
  - |-
    An input–output linearizable system with [relative degree](/dictionary/definitions/relative-degree) $r$ is [feedback linearizable](/dictionary/definitions/feedback-linearizable), with the output as a coordinate, if $r = n$.
  - |-
    When $r < n$, the [zero dynamics](/dictionary/definitions/zero-dynamics) remain nonlinear and are hidden from the output.
---
An input–output linearizable system can be [feedback linearizable](/dictionary/definitions/feedback-linearizable) even when $r < n$, through a different output.
A system is feedback linearizable if and only if it has some output with [relative degree](/dictionary/definitions/relative-degree) $n$.
