---
published: false
title: Linear Matrix Inequality
term: linear matrix inequality
applies_to: constraints in optimization and control
synonyms: [LMI]
levels:
  undergraduate:
    text: |-
      Consider [symmetric](/dictionary/definitions/symmetric-matrix) $n \times n$ matrices $F_0, F_1, \dots, F_m$.
      A _linear matrix inequality_ in the [variable](/dictionary/definitions/variable) $\vect{x} = (x_1, \dots, x_m)$ is the constraint

      $$F(\vect{x}) = F_0 + x_1 F_1 + \dots + x_m F_m \succeq 0,$$

      where $F(\vect{x}) \succeq 0$ means that $F(\vect{x})$ is [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix).
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-1.8, 1.8]
        y: [-1.8, 1.8]
        grid: false
        shapes:
          - { disk: [0, 0, 1], label: '\begin{bmatrix} 1 + x & y \\ y & 1 - x \end{bmatrix} \succeq 0', label_at: [0, 0], label_side: "center" }
          - { point: [1, 0], label: '(1, 0)', label_side: "e" }
          - { point: [0, 1], label: '(0, 1)', label_side: "n" }
      alt: "The set of the points (x, y) that satisfy the linear matrix inequality that the matrix [1 + x, y; y, 1 − x] is positive semidefinite: the closed unit disk, because the determinant 1 − x² − y² and the diagonal entries 1 ± x are nonnegative exactly there."
properties:
  - |-
    The set of $\vect{x}$ that satisfy a linear matrix inequality is [convex](/dictionary/definitions/convex-set).
  - |-
    Several linear matrix inequalities $F^{(1)}(\vect{x}) \succeq 0, \dots, F^{(k)}(\vect{x}) \succeq 0$ hold together if and only if the single block-diagonal linear matrix inequality $\operatorname{diag}(F^{(1)}(\vect{x}), \dots, F^{(k)}(\vect{x})) \succeq 0$ holds.
  - |-
    A system of linear inequalities $\ip{\vect{a}_i}{\vect{x}} \leq b_i$ is a linear matrix inequality with diagonal matrices.
---
### Matrix variables

In control, the [variable](/dictionary/definitions/variable) is often a matrix.
For example, the [Lyapunov](/dictionary/definitions/lyapunov-equation) inequalities

$$P \succ 0, \quad A\trans P + P A \prec 0$$

are linear matrix inequalities in the entries of the [symmetric matrix](/dictionary/definitions/symmetric-matrix) $P$, because each [entry](/dictionary/definitions/matrix-entry) of $A\trans P + P A$ is a [linear combination](/dictionary/definitions/linear-combination) of the entries of $P$.
A matrix $P$ that satisfies them exists if and only if $A$ is [Hurwitz](/dictionary/definitions/hurwitz-matrix).
Here $\succ 0$ means [positive definite](/dictionary/definitions/positive-definite-matrix) and $\prec 0$ means negative definite, which are strict linear matrix inequalities.

### Semidefinite programs

Minimizing a linear function of $\vect{x}$ subject to linear matrix inequalities is a _semidefinite program_, which is a [convex optimization problem](/dictionary/definitions/convex-optimization-problem) that interior-point methods solve efficiently.
The Schur complement turns some inequalities that are nonlinear in $\vect{x}$, such as Riccati inequalities, into linear matrix inequalities.

### Sign conventions

Some authors write linear matrix inequalities as $F(\vect{x}) \preceq 0$, and some require strict inequality.
Each form can be turned into another by changing the signs of the matrices $F_i$.
