---
published: false
title: Dynamic Programming
term: dynamic programming
applies_to: optimization problems with stages
levels:
  undergraduate:
    context: discrete-time optimal control
    text: |-
      Consider the discrete-time [optimal control](/dictionary/definitions/optimal-control) problem of minimizing

      $$\varphi(\vect{x}_N) + \sum_{k = 0}^{N - 1} \ell(\vect{x}_k, \vect{u}_k)$$

      subject to $\vect{x}_{k + 1} = f(\vect{x}_k, \vect{u}_k)$.
      _Dynamic programming_ is the method of solving the problem backward in time, by computing the [value function](/dictionary/definitions/value-function) $V_k$ of each stage from the value function of the next stage with the _Bellman equation_:

      $$V_k(\vect{x}) = \min_{\vect{u}} \Bigl(\ell(\vect{x}, \vect{u}) + V_{k + 1}\bigl(f(\vect{x}, \vect{u})\bigr)\Bigr), \qquad V_N(\vect{x}) = \varphi(\vect{x}).$$
properties:
  - |-
    Dynamic programming rests on _Bellman's principle of optimality_: the last part of an optimal sequence of inputs is optimal for the problem that starts where that part starts.
  - |-
    The minimizing input in the Bellman equation at each stage gives an optimal [feedback](/dictionary/definitions/feedback) law $\vect{u}_k = \mu_k(\vect{x}_k)$, not only one optimal sequence of inputs.
  - |-
    For a linear system with a quadratic cost, the [value functions](/dictionary/definitions/value-function) are quadratic, $V_k(\vect{x}) = \vect{x}\trans P_k \vect{x}$, and the Bellman equation becomes the backward Riccati iteration for the matrices $P_k$ (see [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator)).
  - |-
    In continuous time, the Bellman equation becomes the [Hamilton–Jacobi–Bellman equation](/dictionary/definitions/hamilton-jacobi-bellman-equation).
  - |-
    Computing the [value function](/dictionary/definitions/value-function) on a grid of the state space takes a number of points that grows exponentially with the dimension of the state, which Bellman called the _curse of dimensionality_.
---
Richard Bellman developed dynamic programming in the 1950s; "programming" meant planning, as in "linear programming."
The principle of optimality is also called the _dynamic programming principle_.

In computer science, "dynamic programming" means, more generally, solving a problem by combining the stored solutions of overlapping subproblems, as in shortest-path algorithms.
