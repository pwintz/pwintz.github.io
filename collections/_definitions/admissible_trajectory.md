---
published: false
title: Admissible Trajectory
term: admissible trajectory
applies_to: constrained control systems
synonyms: [feasible trajectory]
levels:
  graduate:
    context: discrete-time systems
    text: |-
      Consider a control system $\vect{x}_{k + 1} = f(\vect{x}_k, \vect{u}_k)$ with a [state constraint set](/dictionary/definitions/admissible-set) $\mathbb{X}$ and, for each state $\vect{x}$, an input constraint set $\mathbb{U}(\vect{x})$.
      For an initial state $\vect{x}_0 \in \mathbb{X}$ and a horizon $N$, an input sequence $\vect{u}_0, \dots, \vect{u}_{N - 1}$ and the [trajectory](/dictionary/definitions/trajectory) $\vect{x}_0, \dots, \vect{x}_N$ that it produces are _admissible_ up to $N$ if

      $$\vect{u}_k \in \mathbb{U}(\vect{x}_k) \quad \text{and} \quad \vect{x}_{k + 1} \in \mathbb{X} \quad \text{for } k = 0, 1, \dots, N - 1.$$
properties:
  - |-
    Every initial part of an admissible trajectory is admissible.
  - |-
    An infinite [trajectory](/dictionary/definitions/trajectory) is admissible if it is admissible up to every horizon $N$.
  - |-
    An admissible trajectory up to $N$ need not extend to an admissible trajectory up to $N + 1$.
---
### Admissible but doomed

An admissible trajectory can end at a state from which every input leads out of $\mathbb{X}$.
The states from which an admissible trajectory of every length exists form the [viability kernel](/dictionary/definitions/viability-kernel) of $\mathbb{X}$, and a [trajectory](/dictionary/definitions/trajectory) that stays in $\mathbb{X}$ for all time is [viable](/dictionary/definitions/viable-trajectory).
[Model predictive control](/dictionary/definitions/model-predictive-control) chooses an admissible input sequence over a finite horizon at each step, and it uses terminal constraints or a [controlled invariant](/dictionary/definitions/controlled-invariant) set so that an admissible sequence exists again at the next step.

### Other meanings of "admissible"

"Admissible" also describes the inputs that a problem allows, such as [measurable](/dictionary/definitions/measurable-signal) inputs with values in $U$, without state constraints.
An [admissible set](/dictionary/definitions/admissible-set) is the set of states that satisfy the state constraints.
