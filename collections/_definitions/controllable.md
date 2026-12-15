---
published: false
title: Controllable System
term: controllable
applies_to: control systems
levels:
  elementary:
    text: |-
      Think of a system that you can steer, like a toy car with a remote control.
      The system is _controllable_ if you can steer it to every state you choose.
  high-school:
    text: |-
      Consider a system whose behavior depends on an input that you choose.
      The system is _controllable_ if, by choosing its input, you can drive it from every starting state to the origin in a finite amount of time.
  undergraduate:
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ (or $\vect{x}_{k+1} = f(\vect{x}_k, \vect{u}_k)$) with state $\vect{x}$ and input $\vect{u}$.
      The system is _controllable_ if, for every initial state, some input steers the state to the origin in finite time.
properties:
  - |-
    For $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with $n$ states, controllability holds exactly when

    $$\rank{\begin{bmatrix} B & A B & \cdots & A^{n-1} B \end{bmatrix}} = n$$

    (the Kalman [rank](/dictionary/definitions/matrix-rank) condition).
  - |-
    Every controllable linear system is [stabilizable](/dictionary/definitions/stabilizable).
---
Many authors, especially for continuous-time linear systems, define "controllable" to mean that any state can be steered to any other state.
For continuous-time linear systems, this agrees with controllability to the origin and with reachability, but in discrete time the notions differ.
