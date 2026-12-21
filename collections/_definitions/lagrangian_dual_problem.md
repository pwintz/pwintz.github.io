---
published: false
title: Lagrangian Dual Problem
term: Lagrangian dual problem
applies_to: constrained optimization problems
synonyms: [Lagrange dual problem, dual problem, Lagrangian dual]
levels:
  undergraduate:
    text: |-
      Consider the [optimization problem](/dictionary/definitions/optimization-problem), called the _primal problem_,

      $$\begin{aligned} \text{minimize} \quad & f_0(\vect{x}) \\ \text{subject to} \quad & f_i(\vect{x}) \leq 0, \quad i = 1, \dots, m, \\ & h_j(\vect{x}) = 0, \quad j = 1, \dots, p. \end{aligned}$$

      Its _Lagrangian_ is $L(\vect{x}, \vect{\lambda}, \vect{\nu}) = f_0(\vect{x}) + \sum_{i} \lambda_i f_i(\vect{x}) + \sum_{j} \nu_j h_j(\vect{x})$, and its _dual function_ is $g(\vect{\lambda}, \vect{\nu}) = \inf_{\vect{x}} L(\vect{x}, \vect{\lambda}, \vect{\nu})$.
      The _Lagrangian dual problem_ is

      $$\begin{aligned} \text{maximize} \quad & g(\vect{\lambda}, \vect{\nu}) \\ \text{subject to} \quad & \lambda_i \geq 0, \quad i = 1, \dots, m. \end{aligned}$$
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-0.5, 5]
        y: [-1.5, 1.6]
        var_tex: '\lambda'
        y_var: 'g(\lambda)'
        curves:
          - { f: "x - x^2/4", from: 0, ends: "[ ", color: 0, key: 'g(\lambda) = \inf_x \bigl( x^2 + \lambda (1 - x) \bigr) = \lambda - \lambda^2/4' }
        segments:
          - { from: [0, 1], to: [5, 1], color: 1, dash: true, key: '\min \setdef{x^2 \suchthat 1 - x \leq 0} = 1' }
        points:
          - { at: [2, 1], label: '(2, 1)', label_side: "n" }
        probe:
          at: 0.8
          from: 0
          to: 5
          values:
            - { curve: 0, tex: 'g(\lambda)', suffix: '\leq 1 = p^{\ast}' }
      alt: "The dual function g(λ) = λ − λ²/4 of the problem of minimizing x² subject to 1 − x ≤ 0, for λ ≥ 0, and the optimal value 1 of that problem. The reader drags λ, and the value g(λ) at it stays at or below 1; the largest value, 1 at λ = 2, equals the optimal value."
properties:
  - |-
    The dual function $g$ is concave, even when the primal problem is not convex, so the dual problem is a [convex optimization problem](/dictionary/definitions/convex-optimization-problem).
  - |-
    Weak duality: the [optimal value](/dictionary/definitions/optimum) $d^{\ast}$ of the dual problem is at most the optimal value $p^{\ast}$ of the primal problem.
  - |-
    Strong duality, $d^{\ast} = p^{\ast}$, holds for convex primal problems that satisfy Slater's condition.
  - |-
    If strong duality holds and the [optimal values](/dictionary/definitions/optimum) are attained, then the primal and dual solutions satisfy the Karush–Kuhn–Tucker conditions.
---
### Lower bounds

For every $\vect{\lambda} \geq \vect{0}$ and every $\vect{\nu}$, the value $g(\vect{\lambda}, \vect{\nu})$ is a lower bound on $p^{\ast}$, because each feasible $\vect{x}$ makes the added terms $\lambda_i f_i(\vect{x})$ nonpositive and $\nu_j h_j(\vect{x})$ zero.
The dual problem looks for the best of these lower bounds.
The difference $p^{\ast} - d^{\ast} \geq 0$ is called the _duality gap_.

### Terminology

The numbers $\lambda_i$ and $\nu_j$ are called _Lagrange multipliers_ or _dual variables_.
This Lagrangian is unrelated to the [Lagrangian of mechanics](/dictionary/definitions/lagrangian), except that both are named after Lagrange.
