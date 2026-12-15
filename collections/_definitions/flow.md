---
title: Flow
term: flow
applies_to: dynamical systems
synonyms: [solution map, flow map]
levels:
  undergraduate:
    context: ordinary differential equations
    text: |-
      Consider a dynamical system $\dot{\vect{x}} = f(\vect{x})$ on $\reals^n$ whose solutions are unique.
      The _flow_ of the system is the function $\varphi$ that maps each time $t$ and initial state $\vect{x}_0$ to the state $\varphi(t, \vect{x}_0)$ at time $t$ of the solution that starts at $\vect{x}_0$:

      $$\frac{\partial}{\partial t} \varphi(t, \vect{x}_0) = f\bigl(\varphi(t, \vect{x}_0)\bigr), \qquad \varphi(0, \vect{x}_0) = \vect{x}_0.$$
properties:
  - |-
    For each initial state $\vect{x}_0$, the function $t \mapsto \varphi(t, \vect{x}_0)$ is a [trajectory](/dictionary/definitions/trajectory).
  - |-
    For each time $t$, the function $\vect{x}_0 \mapsto \varphi(t, \vect{x}_0)$ moves every state forward by the time $t$, and is called the time-$t$ map.
  - |-
    A flow satisfies $\varphi(s + t, \vect{x}_0) = \varphi\bigl(s, \varphi(t, \vect{x}_0)\bigr)$ whenever both sides are defined.
  - |-
    If $f$ is [continuously differentiable](/dictionary/definitions/continuously-differentiable), then each time-$t$ map is a diffeomorphism onto its range.
---
In fluid dynamics, the "flow" is the motion of the fluid itself, which is described by a velocity field, and the flow map of the velocity field is the flow in the sense of this page.
