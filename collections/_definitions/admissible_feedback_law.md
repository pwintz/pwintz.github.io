---
published: false
title: Admissible Feedback Law
term: admissible feedback law
applies_to: constrained control systems
levels:
  graduate:
    context: discrete-time systems
    text: |-
      Consider a control system $\vect{x}_{k + 1} = f(\vect{x}_k, \vect{u}_k)$ with a [state constraint set](/dictionary/definitions/admissible-set) $\mathbb{X}$ and, for each state $\vect{x}$, an input constraint set $\mathbb{U}(\vect{x})$.
      A [feedback](/dictionary/definitions/feedback) law $\mu : \mathbb{X} \to U$ is _admissible_ if, for every state $\vect{x} \in \mathbb{X}$,

      $$\mu(\vect{x}) \in \mathbb{U}(\vect{x}) \quad \text{and} \quad f(\vect{x}, \mu(\vect{x})) \in \mathbb{X}.$$
properties:
  - |-
    Under an admissible feedback law, every [closed-loop](/dictionary/definitions/closed-loop) [trajectory](/dictionary/definitions/trajectory) that starts in $\mathbb{X}$ is an infinite [admissible trajectory](/dictionary/definitions/admissible-trajectory).
  - |-
    If $\mathbb{X}$ has an admissible feedback law, then $\mathbb{X}$ is [controlled invariant](/dictionary/definitions/controlled-invariant).
  - |-
    Under an admissible feedback law, the set $\mathbb{X}$ is [forward invariant](/dictionary/definitions/forward-invariant) for the [closed loop](/dictionary/definitions/closed-loop) $\vect{x}_{k + 1} = f(\vect{x}_k, \mu(\vect{x}_k))$.
---
For time-varying feedback laws $\mu(k, \vect{x})$, the conditions are required for every time $k$ and every $\vect{x} \in \mathbb{X}$.

An admissible feedback law satisfies the input constraints and keeps the state in $\mathbb{X}$ for one step at a time, so it keeps the state in $\mathbb{X}$ forever.
A feedback law that only satisfies the input constraints, $\mu(\vect{x}) \in \mathbb{U}(\vect{x})$, can still drive the state out of $\mathbb{X}$.
