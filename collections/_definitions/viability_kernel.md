---
title: Viability Kernel
term: viability kernel
applies_to: control system
background: |-
  Many systems must keep their [state](/dictionary/definitions/state-control-system) inside a set of admissible states, such as a car that must stay on the road.
  Some admissible states are doomed, however: a car that is driving too quickly toward a sharp bend will not be able to avoid leaving the road.
  The set of all states that are not doomed is defined as the viability kernel.
levels:
  graduate:
    text: |-
      Consider a control system $\dot x = f(x, u)$ and a set of state constraints $K$.
      The _viability kernel_ of $K$ is the largest [subset](/dictionary/definitions/subset) $V \subset K$ such that for every initial state $x_0 \in V$, there exist admissible inputs $u(t)$ and at least one solution starting from $x_0$ and controlled by $u(t)$ that stays in $K$ forever.
properties:
  - |-
    The viability kernel is the largest [controlled invariant](/dictionary/definitions/controlled-invariant) (or weakly [forward invariant](/dictionary/definitions/forward-invariant)) [subset](/dictionary/definitions/subset) of $K$.
---

To keep the state in $K$ forever, a controller must keep the state in a [controlled invariant](/dictionary/definitions/controlled-invariant) subset of $K$, which is a set from which some input keeps the state in the set forever.
Every controlled invariant subset of $K$ is contained in the viability kernel, so the viability kernel is what remains of $K$ after removing the states from which every solution leaves $K$.
