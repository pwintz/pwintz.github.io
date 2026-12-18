---
published: false
title: Safe Trajectory
term: safe trajectory
applies_to: trajectories of dynamical systems with unsafe sets
levels:
  graduate:
    text: |-
      Consider a dynamical system with an unsafe set $X_u$ of states.
      A [trajectory](/dictionary/definitions/trajectory) $\vect{x}(t)$ of the system is _safe_ if, for every time $t$ in its domain,

      $$\vect{x}(t) \notin X_u.$$
properties:
  - |-
    A [trajectory](/dictionary/definitions/trajectory) is safe if and only if it is [viable](/dictionary/definitions/viable-trajectory) in the [complement](/dictionary/definitions/complement-of-set) of $X_u$.
  - |-
    A system is [safe](/dictionary/definitions/safe) with respect to an initial set $X_0$ and an unsafe set $X_u$ if and only if every [trajectory](/dictionary/definitions/trajectory) that starts in $X_0$ is safe.
---
A safe trajectory is described by the states it avoids, while an [admissible trajectory](/dictionary/definitions/admissible-trajectory) and a [viable trajectory](/dictionary/definitions/viable-trajectory) are described by the states they keep to.
Writing the safe states as $K = X \setdiff X_u$, where $X$ is the state space, turns safety into viability in $K$.

Safety is often required only up to a finite time, or only on the domain of a solution that may stop or blow up, so check whether "safe" includes completeness of the [trajectory](/dictionary/definitions/trajectory).
