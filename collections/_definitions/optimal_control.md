---
title: Optimal Control
term: optimal control
applies_to: control problems
levels:
  high-school:
    text: |-
      _Optimal control_ is the study of choosing the inputs to a system over time to make the behavior of the system as good as possible, measured by a cost, while the system obeys its equations of motion.
  undergraduate:
    context: control theory
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with state $\vect{x}(t) \in \reals^n$, input $\vect{u}(t)$ in a set $U$ of allowed inputs, and initial state $\vect{x}_0$.
      _Optimal control_ is the study of problems of the form

      $$\begin{aligned}
      \operatorname*{minimize}_{u(\cdot)} \quad & \varphi\bigl(\vect{x}(T)\bigr) + \int_0^T \ell\bigl(\vect{x}(t), \vect{u}(t)\bigr) \dt \\
      \text{subject to} \quad & \dot{\vect{x}}(t) = f\bigl(\vect{x}(t), \vect{u}(t)\bigr) \\  
      & \vect{x}(0) = \vect{x}_0 \\
      & \vect{u}(t) \in U \text{ for all } t,
      \end{aligned}$$

      where the unknown is the input $\vect{u}$ as a function of time.
properties:
  - |-
    Pontryagin's maximum principle gives necessary conditions for an input to be optimal, in terms of a [Hamiltonian](/dictionary/definitions/hamiltonian) $H(\vect{x}, \vect{u}, \lambda) = \ell(\vect{x}, \vect{u}) + \lambda\trans f(\vect{x}, \vect{u})$ and a costate $\lambda$.
  - |-
    The optimal cost, as a function of the initial state and time, satisfies the Hamilton–Jacobi–Bellman partial differential equation.
  - |-
    Every problem in the [calculus of variations](/dictionary/definitions/calculus-of-variations) is an optimal control problem with the dynamics $\dot{\vect{x}} = \vect{u}$ and $U = \reals^n$.
---
