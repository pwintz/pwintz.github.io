---
published: false
title: Pontryagin's Maximum Principle
term: Pontryagin's maximum principle
applies_to: optimal control problems
synonyms: [Pontryagin's minimum principle, PMP, maximum principle]
levels:
  graduate:
    text: |-
      Consider the [optimal control](/dictionary/definitions/optimal-control) problem of minimizing $\varphi\bigl(\vect{x}(T)\bigr) + \int_0^T \ell\bigl(\vect{x}(t), \vect{u}(t)\bigr) \dt$ subject to $\dot{\vect{x}} = f(\vect{x}, \vect{u})$, $\vect{x}(0) = \vect{x}_0$, and $\vect{u}(t) \in U$, with a free final state, and the [Hamiltonian](/dictionary/definitions/hamiltonian)

      $$H(\vect{x}, \vect{u}, \vect{\lambda}) = \ell(\vect{x}, \vect{u}) + \vect{\lambda}\trans f(\vect{x}, \vect{u}).$$

      _Pontryagin's maximum principle_ is the theorem that if $\vect{u}^{\ast}$ is an optimal input and $\vect{x}^{\ast}$ is its state, then there is a _costate_ $\vect{\lambda}(t)$ such that

      1. $\vect{\lambda}$ satisfies the _costate equation_ $\dot{\vect{\lambda}} = -\partial H / \partial \vect{x}$, evaluated along $(\vect{x}^{\ast}, \vect{u}^{\ast}, \vect{\lambda})$, with the final condition $\vect{\lambda}(T) = \nabla \varphi\bigl(\vect{x}^{\ast}(T)\bigr)$, and
      2. at almost every time $t$, the optimal input minimizes the Hamiltonian over the allowed inputs:

      $$H\bigl(\vect{x}^{\ast}(t), \vect{u}^{\ast}(t), \vect{\lambda}(t)\bigr) = \min_{\vect{u} \in U} H\bigl(\vect{x}^{\ast}(t), \vect{u}, \vect{\lambda}(t)\bigr).$$
properties:
  - |-
    If $U = \reals^m$ and $H$ is [differentiable](/dictionary/definitions/differentiable) in $\vect{u}$, then the minimization gives

    $$\frac{\partial H}{\partial \vect{u}} = \vect{0}.$$
  - |-
    The maximum principle gives necessary conditions for optimality, not sufficient ones.
  - |-
    Along an optimal solution of a problem whose $f$ and $\ell$ do not depend on $t$, the [Hamiltonian](/dictionary/definitions/hamiltonian) is constant, and it is $0$ if the final time is free.
  - |-
    If the input enters $f$ and $\ell$ linearly and is [bounded](/dictionary/definitions/bounded), then minimizing the [Hamiltonian](/dictionary/definitions/hamiltonian) gives inputs at the bounds, which is [bang–bang control](/dictionary/definitions/bang-bang-control).
    For example, see [moving a cart from rest at position $0$ to rest at position $1$ in the shortest time, with an acceleration $u(t)$ between $-1$ and $1$](/dictionary/examples/moving-a-cart-from-rest-to-rest-in-minimum-time-with-bounded-acceleration).
  - |-
    If the [value function](/dictionary/definitions/value-function) $V$ is [differentiable](/dictionary/definitions/differentiable), then the costate is its [gradient](/dictionary/definitions/gradient) along the optimal solution: $\vect{\lambda}(t) = \nabla_{\vect{x}} V\bigl(\vect{x}^{\ast}(t), t\bigr)$.
---
Pontryagin and his students (1956–1962) wrote the [Hamiltonian](/dictionary/definitions/hamiltonian) as $\vect{\lambda}\trans f - \ell$, which the optimal input maximizes, hence the name "maximum principle."
With the Hamiltonian $\ell + \vect{\lambda}\trans f$ used here, the optimal input minimizes it, and some books call the theorem the _minimum principle_.

The general theorem has a multiplier $\lambda_0 \geq 0$ in front of $\ell$, which can be $0$ in _abnormal_ problems, such as some problems with a fixed final state.
With a free final state, as here, the problem is normal, and $\lambda_0 = 1$.
