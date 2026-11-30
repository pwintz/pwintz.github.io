---
published: false
title: Event-Triggered Control
term: event-triggered control
applies_to: sampled-data control systems
synonyms: [event-based control]
levels:
  undergraduate:
    text: |-
      Consider a system $\dot{x} = f(x, u)$ controlled by a digital controller that updates the input $u$ only at times $t_0 < t_1 < t_2 < \cdots$ and holds the input constant between updates, so that $u(t) = k(x(t_k))$ for $t_k \leq t < t_{k+1}$.
      In _event-triggered control_, the controller monitors the state between updates, and the next update happens when a triggering condition first holds, such as when the error $e(t) = x(t_k) - x(t)$ becomes large compared with the state:

      $$t_{k+1} = \inf \setdef{t > t_k \suchthat \norm{e(t)} \geq \sigma \norm{x(t)}},$$

      for a constant $\sigma > 0$.
properties:
  - |-
    Event-triggered control updates the input only when the state has changed enough to need an update, so it uses fewer updates and less communication than periodic control with the same performance.
  - |-
    Event-triggered control needs continuous (or frequent) measurement of the state between updates, to check the triggering condition.
  - |-
    A triggering condition must ensure a positive minimum time between updates, so that the updates do not accumulate at one time ([Zeno](/dictionary/definitions/zeno-solution) behavior).
---
