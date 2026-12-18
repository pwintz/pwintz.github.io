---
published: false
title: Viable Trajectory
term: viable
applies_to: trajectories of constrained systems
synonyms: [viable solution]
levels:
  graduate:
    text: |-
      Consider a dynamical system, such as a control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ or a differential inclusion $\dot{\vect{x}} \in F(\vect{x})$, and a set $K$ of states.
      A [trajectory](/dictionary/definitions/trajectory) $\vect{x}(t)$ of the system is _viable_ in $K$ if, for every time $t \geq 0$,

      $$\vect{x}(t) \in K.$$
properties:
  - |-
    A set $K$ is [controlled invariant](/dictionary/definitions/controlled-invariant), or _viable_, if a viable [trajectory](/dictionary/definitions/trajectory) in $K$ starts at each point of $K$.
  - |-
    The [viability kernel](/dictionary/definitions/viability-kernel) of $K$ is the set of initial states from which some [trajectory](/dictionary/definitions/trajectory) is viable in $K$.
  - |-
    A [trajectory](/dictionary/definitions/trajectory) that is viable in $K$ is viable in every set that contains $K$.
---
### Viability theory

Viability theory studies which initial states have viable trajectories and how to choose inputs that keep trajectories viable.
The viability theorem characterizes sets with viable trajectories through their [contingent cones](/dictionary/definitions/contingent-cone): a [closed set](/dictionary/definitions/closed-set) $K$ has a viable [trajectory](/dictionary/definitions/trajectory) from each of its points, under mild conditions on $F$, if $F(\vect{x})$ meets the contingent cone of $K$ at every $\vect{x} \in K$.

### Viable sets

In [model predictive control](/dictionary/definitions/model-predictive-control), the [state constraint set](/dictionary/definitions/admissible-set) $\mathbb{X}$ of $\vect{x}_{k + 1} = f(\vect{x}_k, \vect{u}_k)$ is called _viable_ if, for each $\vect{x} \in \mathbb{X}$, some admissible input $\vect{u}$ gives $f(\vect{x}, \vect{u}) \in \mathbb{X}$.
Then every state of $\mathbb{X}$ has a viable trajectory, which is an [admissible trajectory](/dictionary/definitions/admissible-trajectory) for every horizon.
