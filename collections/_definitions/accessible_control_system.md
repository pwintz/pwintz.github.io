---
published: false
title: Accessible Control System
term: accessible
applies_to: control systems
synonyms: [locally accessible]
levels:
  graduate:
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with admissible inputs, and let $R(\vect{x}_0, \leq T)$ be its [reachable set](/dictionary/definitions/reachable-set) from $\vect{x}_0$ within time $T$: the set of states that solutions from $\vect{x}_0$ reach at some time in $[0, T]$.
      The system is _accessible_ from $\vect{x}_0$ if, for some time $T > 0$, the reachable set $R(\vect{x}_0, \leq T)$ has a nonempty [interior](/dictionary/definitions/interior).
properties:
  - |-
    Every system that is [small-time locally controllable](/dictionary/definitions/small-time-locally-controllable) from $\vect{x}_0$ is accessible from $\vect{x}_0$.
  - |-
    A [control-affine](/dictionary/definitions/control-affine) system with [analytic](/dictionary/definitions/analytic) [vector fields](/dictionary/definitions/vector-field) is accessible from $\vect{x}_0$ if and only if it satisfies the [Lie algebra rank condition](/dictionary/definitions/lie-algebra-rank-condition) at $\vect{x}_0$.
  - |-
    A [linear](/dictionary/definitions/linear-system) system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with unbounded inputs is accessible from $\vect{0}$ if and only if it is [controllable](/dictionary/definitions/controllable).
---
### Accessible is weaker than controllable

Accessibility says that the system can reach a full-dimensional set of states, but not that it can reach the states around $\vect{x}_0$ or return to $\vect{x}_0$.
A system with drift can be accessible but unable to move against its drift.
See [this example](/dictionary/examples/dot-x-1-eq-u-dot-x-2-eq-x-1-squared), whose second state cannot decrease.

### Why accessibility

For nonlinear systems, [controllability](/dictionary/definitions/controllable) is hard to check, but accessibility is decided by the rank of [Lie brackets](/dictionary/definitions/lie-bracket) at a single point, through the [Lie algebra rank condition](/dictionary/definitions/lie-algebra-rank-condition).
