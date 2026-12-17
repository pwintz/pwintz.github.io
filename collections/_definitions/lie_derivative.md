---
title: Lie Derivative
term: Lie derivative
applies_to: functions and vector fields along vector fields
synonyms: ['$L_{\vect{f}} V$', "$\\dot{V}$"]
levels:
  high-school:
    context: dynamical systems
    text: |-
      Consider a function $V : \reals^n \to \reals$ and a [vector field](/dictionary/definitions/vector-field) $\vect{f} : \reals^n \to \reals^n$.
      The _Lie derivative_ of $V$ along $\vect{f}$ is

      $$L_{\vect{f}} V(\vect{x}) = \ip{\nabla V(\vect{x})}{\vect{f}(\vect{x})}.$$
    figure:
      widget: lie-derivative
      params:
        x: [2, 0.5]
        snap: 0.1
      alt: |-
        The plane with a swirling vector field f, the level curves of a function V with four local minima, and a point x, beside a 3D view of the graph of V that can be turned.
        At x, the gradient of V, the vector f(x), and the level curve of V through x are shown, with the Lie derivative of V along f at x, which is the inner product of the gradient and f(x).
        On the graph of V, an arrow from the point above x in the direction of f(x) climbs where the Lie derivative is positive and falls where it is negative.
        The point x can be moved, which shows that V increases in the direction of f(x) where the Lie derivative is positive, decreases where it is negative, and f(x) is tangent to the level curve of V through x where it is zero.

  undergraduate:
    context: nonlinear control
    text: |-
      Consider two [continuously differentiable](/dictionary/definitions/continuously-differentiable) [vector fields](/dictionary/definitions/vector-field) $\vect{f} : \reals^n \to \reals^n$ and $\vect{g} : \reals^n \to \reals^n$, with [Jacobian](/dictionary/definitions/jacobian) matrices $\frac{\partial \vect{f}}{\partial \vect{x}}$ and $\frac{\partial \vect{g}}{\partial \vect{x}}$.
      The _Lie derivative_ of $\vect{g}$ along $\vect{f}$ is the vector field $L_{\vect{f}} \vect{g}$ defined by

      $$L_{\vect{f}} \vect{g}(\vect{x}) = \frac{\partial \vect{g}}{\partial \vect{x}}(\vect{x}) \, \vect{f}(\vect{x}) - \frac{\partial \vect{f}}{\partial \vect{x}}(\vect{x}) \, \vect{g}(\vect{x}).$$
    figure:
      widget: lie-bracket-loop
      params:
        x: [1, -0.5]
        t: 0.4
        snap: 0.1
      alt: |-
        For the vector fields f(x) = (1, x₁) and g(x) = (−x₂, 1) on the plane, a point x with the vectors f(x), g(x), and the Lie derivative of g along f at x, which is (−x₁, x₂), computed from the Jacobian matrices.
        A loop starts at x and follows f, then g, then f backward, then g backward, each for a time t that can be changed.
        The gap from x to the end of the loop, divided by t², approaches the Lie derivative as t shrinks.
        The point x can be moved.
      text_after: |-
        The loop follows $\vect{f}$, then $\vect{g}$, then $\vect{f}$ backward, then $\vect{g}$ backward, each for time $t$.
        If the [flows](/dictionary/definitions/flow) of $\vect{f}$ and $\vect{g}$ commuted, then the loop would close; instead, its gap $\vect{d}(t)$ is about $t^2 L_{\vect{f}} \vect{g}(\vect{x})$ for small $t$.

  graduate:
    context: differential geometry
    text: |-
      Consider a smooth [manifold](/dictionary/definitions/manifold) $M$ and a smooth [vector field](/dictionary/definitions/vector-field) $\vect{f}$ on $M$, where $\phi_t$ is the [flow](/dictionary/definitions/flow) of $\vect{f}$.
      For each point $\vect{x}$ in $M$, let ${\diff{\phi_t}}_{\vect{x}}$ be the [differential](/dictionary/definitions/differential) of $\phi_t$ at $\vect{x}$, which maps the [tangent space](/dictionary/definitions/tangent-space) $T_{\vect{x}} M$ to $T_{\phi_t(\vect{x})} M$.

      The _Lie derivative_ of a smooth function $V : M \to \reals$ along $\vect{f}$ is the function $L_{\vect{f}} V : M \to \reals$ defined by

      $$L_{\vect{f}} V(\vect{x}) = \frac{\diff{}}{\dt} V(\phi_t(\vect{x})) \big\rvert_{t = 0}.$$

      The _Lie derivative_ of a smooth vector field $\vect{g}$ on $M$ along $\vect{f}$ is the vector field $L_{\vect{f}} \vect{g}$ defined by

      $$L_{\vect{f}} \vect{g}(\vect{x}) = \frac{\diff{}}{\dt} {\diff{\phi_{-t}}}_{\phi_t(\vect{x})} \big( \vect{g}(\phi_t(\vect{x})) \big) \big\rvert_{t = 0}.$$

      [Lie derivatives of differential forms](/dictionary/definitions/lie-derivative-of-a-differential-form) are defined in the same way, using the flow $\phi_t$.
properties:
  - |-
    If $L_{\vect{f}} V(\vect{x}) \leq 0$ for all $\vect{x}$, then $V$ never increases along solutions of $\dot{\vect{x}} = \vect{f}(\vect{x})$.
    This is how [Lyapunov functions](/dictionary/definitions/lyapunov-function) are checked, without solving the system.
  - |-
    The Lie derivative $L_{\vect{f}} \vect{g}$ of a vector field $\vect{g}$ along $\vect{f}$ is the [Lie bracket](/dictionary/definitions/lie-bracket) $[\vect{f}, \vect{g}]$.
---

Consider a solution $\vect{x}(t)$ of $\dot{\vect{x}} = \vect{f}(\vect{x})$.
By the chain rule, the rate of change of $V$ along $\vect{x}(t)$ is

$$\frac{\diff{}}{\dt} V(\vect{x}(t)) = \ip{\nabla V(\vect{x}(t))}{\dot{\vect{x}}(t)} = L_{\vect{f}} V(\vect{x}(t)).$$

Thus, $L_{\vect{f}} V(\vect{x})$ is the rate of change of $V$ along each solution that passes through $\vect{x}$.
The Lie derivative $L_{\vect{f}} V$ is computed from $\vect{f}$ directly, without finding the solutions.
