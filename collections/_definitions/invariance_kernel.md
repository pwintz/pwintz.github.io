---
published: false
title: Invariance Kernel
term: invariance kernel
applies_to: control system
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   Many systems must keep their [state](/dictionary/definitions/state-control-system) inside a set of admissible states, such as a car that must stay on the road.
#   Some inputs are not chosen by a [controller](/dictionary/definitions/controller), however, such as a [disturbance](/dictionary/definitions/disturbance) like a gust of wind that pushes a car sideways.
#   The set of all states from which the state stays admissible whatever the input is defined as the invariance kernel.
levels:
  graduate:
    text: |-
      Consider a control system $\dot x = f(x, u)$ and a set of state constraints $K$.
      The _invariance kernel_ of $K$ is the largest [subset](/dictionary/definitions/subset) $V \subset K$ such that, for every initial state $x_0 \in V$ and every admissible input $u(t)$, every solution starting from $x_0$ and controlled by $u(t)$ stays in $K$ forever.
properties:
  - |-
    If, from every state in $K$, some admissible input gives a solution that is defined for all future time, then the invariance kernel of $K$ is a [subset](/dictionary/definitions/subset) of the [viability kernel](/dictionary/definitions/viability-kernel) of $K$.
  - |-
    For a system without inputs whose solutions are unique and defined for all future time, the invariance kernel and the [viability kernel](/dictionary/definitions/viability-kernel) of $K$ are the same set.
---
Some authors write $\operatorname{Inv}(K)$ for the invariance kernel of $K$ and $\operatorname{Viab}(K)$ for the [viability kernel](/dictionary/definitions/viability-kernel).

The invariance kernel treats the input as a [disturbance](/dictionary/definitions/disturbance) that might do the worst possible thing, whereas the viability kernel treats the input as a control that a [controller](/dictionary/definitions/controller) chooses.
For the comparison, see [viability kernel vs. invariance kernel](/dictionary/distinctions/viability-kernel-vs-invariance-kernel).
