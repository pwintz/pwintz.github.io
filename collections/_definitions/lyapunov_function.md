---
published: false
title: Lyapunov Function
term: Lyapunov function
applies_to: equilibria
levels:
  elementary:
    text: |-
      Think of a system that moves and eventually comes to rest, like a swinging pendulum.
      A _Lyapunov function_ is a measure, like [energy](/dictionary/definitions/energy), that keeps going down as the system moves, until the system comes to rest.
  high-school:
    text: |-
      Consider a system with an [equilibrium](/dictionary/definitions/equilibrium).
      A _Lyapunov function_ is an energy-like quantity that is smallest at the equilibrium and never increases as the system evolves, which shows that solutions cannot wander far from the equilibrium.
  undergraduate:
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x})$ with an [equilibrium](/dictionary/definitions/equilibrium) at $\vect{x} = \vect{0}$.
      A _Lyapunov function_ for the equilibrium is a [continuously differentiable](/dictionary/definitions/continuously-differentiable), [positive definite](/dictionary/definitions/positive-definite-function) function $V$ whose derivative along solutions satisfies

      $$\dot{V}(\vect{x}) = \nabla V(\vect{x}) \cdot f(\vect{x}) \leq 0$$

      near $\vect{0}$.
    figure:
      widget: lyapunov
      caption: |-
        The graph of a Lyapunov function $V$ over the plane of states $\vect{x} = (x_1, x_2)$, with a solution $\vect{x}(t)$ in the plane and the point $(\vect{x}(t), V(\vect{x}(t)))$ on the graph.
        The set of states $\vect{x}$ such that $V(\vect{x}) \leq V(\vect{x}(t))$ is shaded, and a graph of the value $V(\vect{x}(t))$ over time is beside it.
        The dashed curve is the level curve through the starting state.
        Choose a system, drag to turn the view, or click the graph of $V$ to start a solution there.
      alt: "An animation of the graph of a Lyapunov function V over the plane of states, which has its minimum at the origin. A solution spirals in toward the origin across the level curves of V, and the sublevel set through the solution shrinks. Beside it, a graph of V along the solution, which never increases."
properties:
  - |-
    If a Lyapunov function exists, then the [equilibrium](/dictionary/definitions/equilibrium) is stable.
    If $\dot{V}$ is negative definite, then it is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
    If, in addition, $V$ is radially unbounded and $\dot{V}(\vect{x}) < 0$ for all $\vect{x} \neq \vect{0}$, it is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable).
  - |-
    Converse Lyapunov theorems: every [asymptotically stable](/dictionary/definitions/asymptotically-stable) [equilibrium](/dictionary/definitions/equilibrium) of a system with a [locally Lipschitz](/dictionary/definitions/locally-lipschitz-continuous) $f$ has a Lyapunov function with $\dot{V}$ negative definite.
  - |-
    Each [sublevel set](/dictionary/definitions/sublevel-set) $\setdef{\vect{x} \suchthat V(\vect{x}) \leq c}$ of a Lyapunov function (within the region where $\dot{V} \leq 0$) is [forward invariant](/dictionary/definitions/forward-invariant).
---
Conventions vary on whether $\dot{V}$ must be negative semidefinite or negative definite.
Some authors call the latter a _strict_ Lyapunov function.
