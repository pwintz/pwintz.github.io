---
published: false
title: Self-Triggered Control
term: self-triggered control
applies_to: sampled-data control systems
levels:
  undergraduate:
    text: |-
      Consider a system $\dot{x} = f(x, u)$ controlled by a digital controller that updates the input $u$ only at times $t_0 < t_1 < t_2 < \cdots$ and holds the input constant between updates, so that $u(t) = k(x(t_k))$ for $t_k \leq t < t_{k+1}$.
      In _self-triggered control_, at each update, the controller also chooses the time of the next update, from the state measured at that update and a model of the system:

      $$t_{k+1} = t_k + \tau(x(t_k)),$$

      for a function $\tau$ with positive values.
properties:
  - |-
    Self-triggered control needs no measurements between updates, so the sensors can sleep, which saves energy and communication.
  - |-
    A self-triggered controller usually chooses $\tau(x(t_k))$ by predicting, from a model, when a triggering condition of [event-triggered control](/dictionary/definitions/event-triggered-control) would first hold.
    Because the prediction must allow for [disturbances](/dictionary/definitions/disturbance) and modeling errors, self-triggered control usually updates more often than event-triggered control.
---
