---
published: false
title: Model Reference Adaptive Control
term: model reference adaptive control
applies_to: controllers
synonyms: [MRAC, model reference adaptive system, MRAS]
levels:
  graduate:
    text: |-
      Consider a plant with unknown parameters, and a _reference model_, which is a stable system whose output $y_m$ is the desired response to the reference $r$.
      _Model reference adaptive control_ is [adaptive control](/dictionary/definitions/adaptive-control) in which the parameters of the [controller](/dictionary/definitions/controller) are adjusted to drive the error $e = y - y_m$ between the output $y$ of the plant and the output of the reference model to $0$.
properties:
  - |-
    In a Lyapunov design, the adaptation law is chosen so that a [Lyapunov function](/dictionary/definitions/lyapunov-function) of the error and the parameter errors does not increase, and [Barbalat's lemma](/dictionary/definitions/barbalats-lemma) then shows that $e(t) \to 0$.
    For example, see [model reference adaptive control of $\dot{x} = a x + b u$ with unknown $a$ and $b > 0$](/dictionary/examples/model-reference-adaptive-control-of-dot-x-eq-a-x-plus-b-u).
  - |-
    The _MIT rule_ adjusts each parameter $\theta$ down the [gradient](/dictionary/definitions/gradient) of $e^2/2$:

    $$\dot{\theta} = -\gamma e \frac{\partial e}{\partial \theta}.$$

    The MIT rule is simple but can make the [closed loop](/dictionary/definitions/closed-loop) unstable when the adaptation gain $\gamma$ or the reference is large.
  - |-
    When only the output is measured, the proofs of stability need the [transfer function](/dictionary/definitions/transfer-function) of the error equation to be [strictly positive real](/dictionary/definitions/strictly-positive-real).
  - |-
    The parameters of the [controller](/dictionary/definitions/controller) converge to the values that match the reference model only if the reference is persistently exciting.
---
The MIT rule was introduced around 1958 at the MIT Instrumentation Laboratory for flight control.
