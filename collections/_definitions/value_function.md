---
published: false
title: Value Function
term: value function
applies_to: optimal control problems
synonyms: [Bellman value function, optimal cost-to-go]
levels:
  undergraduate:
    context: optimal control
    text: |-
      Consider the [optimal control](/dictionary/definitions/optimal-control) problem of minimizing the cost

      $$\varphi\bigl(\vect{x}(T)\bigr) + \int_t^T \ell\bigl(\vect{x}(\tau), \vect{u}(\tau)\bigr) \diff{\tau}$$

      subject to $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ over the inputs $\vect{u}$ on the interval $[t, T]$, starting from the state $\vect{x}(t) = \vect{x}$.
      The _value function_ of the problem is the optimal cost, as a function of the initial state $\vect{x}$ and the initial time $t$:

      $$V(\vect{x}, t) = \inf_{\vect{u}(\cdot)} \left(\varphi\bigl(\vect{x}(T)\bigr) + \int_t^T \ell\bigl(\vect{x}(\tau), \vect{u}(\tau)\bigr) \diff{\tau}\right).$$
properties:
  - |-
    At the final time, the value function is the terminal cost: $V(\vect{x}, T) = \varphi(\vect{x})$.
  - |-
    The value function satisfies the _principle of optimality_: for every $h$ such that $0 < h \leq T - t$,

    $$V(\vect{x}, t) = \inf_{\vect{u}(\cdot)} \left(\int_t^{t + h} \ell\bigl(\vect{x}(\tau), \vect{u}(\tau)\bigr) \diff{\tau} + V\bigl(\vect{x}(t + h), t + h\bigr)\right).$$
  - |-
    If the value function is [continuously differentiable](/dictionary/definitions/continuously-differentiable), then it satisfies the [Hamilton–Jacobi–Bellman equation](/dictionary/definitions/hamilton-jacobi-bellman-equation).
  - |-
    The value function of the infinite-horizon [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) problem is $V(\vect{x}) = \vect{x}\trans P \vect{x}$, where $P$ solves the algebraic Riccati equation.
  - |-
    The value function is often not [differentiable](/dictionary/definitions/differentiable), as in minimum-time problems.
    For example, see [moving a cart from rest at position $0$ to rest at position $1$ in the shortest time, with an acceleration $u(t)$ between $-1$ and $1$](/dictionary/examples/moving-a-cart-from-rest-to-rest-in-minimum-time-with-bounded-acceleration).
  - |-
    For an infinite-horizon problem with a [positive definite](/dictionary/definitions/positive-definite-function) running cost $\ell$, the value function is often a [Lyapunov function](/dictionary/definitions/lyapunov-function) for the optimal [closed loop](/dictionary/definitions/closed-loop).
---
In reinforcement learning and [Markov decision processes](/dictionary/definitions/markov-decision-process), the value function usually gives the expected total reward, which is maximized instead of minimized, and the value function $V^{\pi}$ of a fixed policy $\pi$ is distinguished from the optimal value function $V^{\ast}$.
The _action-value function_ $Q(\vect{x}, \vect{u})$ gives the value of taking the action $\vect{u}$ first.
