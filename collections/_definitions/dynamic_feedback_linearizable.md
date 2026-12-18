---
published: false
title: Dynamic Feedback Linearizable System
term: dynamic feedback linearizable
applies_to: control systems
synonyms: [linearizable by dynamic feedback]
levels:
  graduate:
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) \vect{u}$.
      The system is _dynamic feedback linearizable_ (on a region) if a dynamic [feedback](/dictionary/definitions/feedback) law

      $$\dot{\vect{z}} = a(\vect{x}, \vect{z}) + b(\vect{x}, \vect{z}) \vect{v}, \quad \vect{u} = \alpha(\vect{x}, \vect{z}) + \beta(\vect{x}, \vect{z}) \vect{v},$$

      with a new state $\vect{z}$ and a new input $\vect{v}$, together with a change of coordinates of $(\vect{x}, \vect{z})$, [transforms](/dictionary/definitions/transform) the [closed loop](/dictionary/definitions/closed-loop) into a [controllable](/dictionary/definitions/controllable) linear system with the input $\vect{v}$.
properties:
  - |-
    Every [feedback linearizable](/dictionary/definitions/feedback-linearizable) system, which is linearizable by [static feedback](/dictionary/definitions/static-feedback), is dynamic feedback linearizable.
  - |-
    A single-input system is dynamic feedback linearizable if and only if it is linearizable by [static feedback](/dictionary/definitions/static-feedback).
  - |-
    Every differentially flat system is dynamic feedback linearizable, with endogenous [dynamic feedback](/dictionary/definitions/dynamic-feedback).
---
### The unicycle

The unicycle $\dot{x} = v \cos \theta$, $\dot{y} = v \sin \theta$, $\dot{\theta} = \omega$ is not linearizable by [static feedback](/dictionary/definitions/static-feedback), because the [distribution](/dictionary/definitions/distribution-differential-geometry) spanned by its two input fields is not involutive: their [Lie bracket](/dictionary/definitions/lie-bracket) points sideways, out of the distribution.
Adding the speed $v$ as a state, with its derivative $\dot{v} = a$ as a new input, makes the second derivatives of the position $(x, y)$ an [invertible function](/dictionary/definitions/bijective) of $(a, \omega)$ wherever $v \neq 0$, so the extended system is linearized by feedback with the output $(x, y)$.
See [this example](/dictionary/examples/the-unicycle-with-the-speed-v-and-the-turning-rate-omega-as-inputs).
