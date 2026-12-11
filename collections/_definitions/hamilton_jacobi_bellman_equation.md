---
published: false
title: Hamilton–Jacobi–Bellman Equation
term: Hamilton–Jacobi–Bellman equation
applies_to: optimal control problems
synonyms: [HJB equation]
levels:
  graduate:
    text: |-
      Consider the [optimal control](/dictionary/definitions/optimal-control) problem of minimizing $\varphi\bigl(\vect{x}(T)\bigr) + \int_0^T \ell\bigl(\vect{x}(t), \vect{u}(t)\bigr) \dt$ subject to $\dot{\vect{x}} = f(\vect{x}, \vect{u})$.
      The _Hamilton–Jacobi–Bellman equation_ of the problem is the partial [differential equation](/dictionary/definitions/differential-equation)

      $$-\frac{\partial V}{\partial t}(\vect{x}, t) = \min_{\vect{u}} \Bigl(\ell(\vect{x}, \vect{u}) + \nabla_{\vect{x}} V(\vect{x}, t) \cdot f(\vect{x}, \vect{u})\Bigr)$$

      for an unknown function $V(\vect{x}, t)$, with the final condition $V(\vect{x}, T) = \varphi(\vect{x})$.
properties:
  - |-
    If the [value function](/dictionary/definitions/value-function) of the problem is [continuously differentiable](/dictionary/definitions/continuously-differentiable), then the value function solves the Hamilton–Jacobi–Bellman equation.
  - |-
    _Verification theorem:_ If a [continuously differentiable](/dictionary/definitions/continuously-differentiable) function $V$ solves the Hamilton–Jacobi–Bellman equation, and the minimizing input $\vect{u}^{\ast}(\vect{x}, t)$ gives solutions of the system, then $V$ is the [value function](/dictionary/definitions/value-function) and $\vect{u}^{\ast}$ is an optimal [feedback](/dictionary/definitions/feedback).
  - |-
    For an infinite-horizon problem, the [value function](/dictionary/definitions/value-function) does not depend on $t$, and the equation becomes

    $$0 = \min_{\vect{u}} \bigl(\ell(\vect{x}, \vect{u}) + \nabla V(\vect{x}) \cdot f(\vect{x}, \vect{u})\bigr).$$
  - |-
    For the [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator), the guess $V(\vect{x}) = \vect{x}\trans P \vect{x}$ turns the Hamilton–Jacobi–Bellman equation into the algebraic Riccati equation, and the minimizing input is $\vect{u} = -R\invs B\trans P \vect{x}$.
  - |-
    The expression that is minimized is the [Hamiltonian](/dictionary/definitions/hamiltonian) $H(\vect{x}, \vect{u}, \vect{\lambda}) = \ell(\vect{x}, \vect{u}) + \vect{\lambda}\trans f(\vect{x}, \vect{u})$ with $\vect{\lambda} = \nabla_{\vect{x}} V$.
    Along an optimal solution, $\nabla_{\vect{x}} V$ is the costate of [Pontryagin's maximum principle](/dictionary/definitions/pontryagin-maximum-principle).
  - |-
    The [value function](/dictionary/definitions/value-function) is often not [differentiable](/dictionary/definitions/differentiable), and then it solves the Hamilton–Jacobi–Bellman equation in the weaker sense of _viscosity solutions_ (Crandall and Lions).
---
The name joins the Hamilton–Jacobi equation of classical mechanics with Bellman's [dynamic programming](/dictionary/definitions/dynamic-programming), whose continuous-time limit it is.

For the system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) \vect{u}$ with the output $\vect{y} = h(\vect{x})$, the related _Hamilton–Jacobi inequality_

$$\nabla V \cdot f + \frac{1}{2 \gamma^2} \nabla V\trans g g\trans \nabla V + \frac{1}{2} h\trans h \leq 0$$

is used in nonlinear [H∞ control](/dictionary/definitions/h-infinity-control): if a [continuously differentiable](/dictionary/definitions/continuously-differentiable) [positive semidefinite function](/dictionary/definitions/positive-semidefinite-function) $V$ satisfies it, then the system has [$L^2$ gain](/dictionary/definitions/finite-l2-gain) at most $\gamma$.
