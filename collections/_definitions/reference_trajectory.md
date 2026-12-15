---
published: false
title: Reference Trajectory
term: reference trajectory
applies_to: control systems
synonyms: [reference, reference signal, command signal]
levels:
  high-school:
    text: |-
      Consider a [controller](/dictionary/definitions/controller) that steers a quantity that changes over time, such as the position of a self-driving car.
      A _reference trajectory_ gives the desired value of the quantity at each time, such as where the car should be at each moment, and is given to the controller as a moving target.
  undergraduate:
    context: control systems
    text: |-
      Consider a control system with the [output](/dictionary/definitions/output-control-system) $\vect{y}(t) \in \reals^p$.
      A _reference trajectory_ is a function $\vect{r} : [t_0, \infty) \to \reals^p$ that gives the desired value $\vect{r}(t)$ of the output at each time $t \geq t_0$.
properties:
  - |-
    [Tracking](/dictionary/definitions/tracking) is the control problem of making the output follow the reference trajectory, so that the tracking error

    $$\vect{e}(t) = \vect{r}(t) - \vect{y}(t)$$

    converges to zero or stays small.
  - |-
    A constant reference trajectory is a [set point](/dictionary/definitions/set-point), and making the output reach it and stay there is [regulation](/dictionary/definitions/regulation).
  - |-
    A reference trajectory is an [exogenous input](/dictionary/definitions/exogenous-input) of the [closed-loop](/dictionary/definitions/closed-loop) system.
---

A reference trajectory is an [exogenous input](/dictionary/definitions/exogenous-input) because the [controller](/dictionary/definitions/controller) receives it, but the system does not determine it.

### Feasible Reference Trajectories

A reference trajectory for the [state](/dictionary/definitions/state-control-system) of a system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ is often given with a reference input $\vect{u}_{\mathrm{ref}}$ such that the pair $(\vect{x}_{\mathrm{ref}}, \vect{u}_{\mathrm{ref}})$ is a [trajectory](/dictionary/definitions/trajectory) of the system:

$$\dot{\vect{x}}_{\mathrm{ref}}(t) = f\bigl(\vect{x}_{\mathrm{ref}}(t), \vect{u}_{\mathrm{ref}}(t)\bigr).$$

Such a reference trajectory is called _feasible_, and the system can follow it exactly from the state $\vect{x}_{\mathrm{ref}}(t_0)$.
