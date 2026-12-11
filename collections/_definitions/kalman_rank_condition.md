---
published: false
title: Kalman Rank Condition
term: Kalman rank condition
applies_to: linear control systems
synonyms: [controllability rank condition]
levels:
  undergraduate:
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) control system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$, where $A$ is an $n \times n$ matrix and $B$ is an $n \times m$ matrix.
      The _controllability matrix_ of the system is the $n \times n m$ matrix

      $$\mathcal{C} = \begin{bmatrix} B & A B & A^2 B & \cdots & A^{n - 1} B \end{bmatrix}.$$

      The system satisfies the _Kalman rank condition_ if the [controllability](/dictionary/definitions/controllable) matrix has [full rank](/dictionary/definitions/full-rank):

      $$\rank{\mathcal{C}} = n.$$
properties:
  - |-
    A linear [time-invariant](/dictionary/definitions/time-invariant) system is [controllable](/dictionary/definitions/controllable) if and only if it satisfies the Kalman rank condition.
  - |-
    The [range](/dictionary/definitions/range-image) of the [controllability](/dictionary/definitions/controllable) matrix, $\range{\mathcal{C}}$, is the set of states that can be [reached](/dictionary/definitions/reachable) from $\vect{0}$.
  - |-
    The powers of $A$ stop at $A^{n - 1}$ because of the Cayley–Hamilton theorem: $A^n$ is a [linear combination](/dictionary/definitions/linear-combination) of $I, A, \dots, A^{n - 1}$ (see [characteristic polynomial](/dictionary/definitions/characteristic-polynomial)), so adding $A^n B$ and higher powers would not raise the rank.
  - |-
    The system $\dot{\vect{x}} = A \vect{x}$ with the output $\vect{y} = C \vect{x}$, where $C$ is a $p \times n$ matrix, is [observable](/dictionary/definitions/observable) if and only if the _observability matrix_

    $$\mathcal{O} = \begin{bmatrix} C \\ C A \\ \vdots \\ C A^{n - 1} \end{bmatrix}$$

    has rank $n$.
  - |-
    The [Popov–Belevitch–Hautus test](/dictionary/definitions/pbh-test) is an equivalent condition that also identifies which [eigenvalues](/dictionary/definitions/eigenvalue) of $A$ are uncontrollable.
---
The condition is named after Rudolf E. Kálmán.
Some books also call the rank condition on the [observability](/dictionary/definitions/observable) matrix a Kalman rank condition.

The symbol $\mathcal{C}$ for the [controllability](/dictionary/definitions/controllable) matrix is easy to confuse with the output matrix $C$, so some books write $\mathcal{C}(A, B)$, $\mathcal{R}$, or $P$ instead.

For nonlinear [control-affine](/dictionary/definitions/control-affine) systems, the [Lie algebra](/dictionary/definitions/lie-algebra) rank condition, which uses [Lie brackets](/dictionary/definitions/lie-bracket) of the [vector fields](/dictionary/definitions/vector-field), plays a similar role.
