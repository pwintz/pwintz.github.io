---
published: false
title: Linear System
term: linear (system)
applies_to: dynamical systems
levels:
  high-school:
    text: |-
      Consider a system that responds to an input, starting from rest.
      The system is _linear_ if doubling the input doubles the response, and the response to a sum of inputs is the sum of the responses.
  undergraduate:
    text: |-
      Consider a system with state $\vect{x}$, input $\vect{u}$, and output $\vect{y}$.
      The system is _linear_ if its equations are linear in the state and input:

      $$\begin{aligned} \dot{\vect{x}} &= A(t) \vect{x} + B(t) \vect{u}, \\ \vect{y} &= C(t) \vect{x} + D(t) \vect{u}. \end{aligned}$$
properties:
  - |-
    Linear systems satisfy the superposition principle: the response to $a \vect{u}_1 + b \vect{u}_2$ from the initial state $a \vect{x}_1 + b \vect{x}_2$ is $a$ times the response to $\vect{u}_1$ from $\vect{x}_1$ plus $b$ times the response to $\vect{u}_2$ from $\vect{x}_2$.
---
