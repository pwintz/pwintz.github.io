---
published: false
title: Kalman Decomposition
term: Kalman decomposition
applies_to: linear control systems
levels:
  graduate:
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with the [output](/dictionary/definitions/output-control-system) $\vect{y} = C \vect{x}$.
      The _Kalman decomposition_ of the system is a change of coordinates $\vect{z} = T \vect{x}$ that splits the state into the four parts

      1. $\vect{z}_1$, which is [controllable](/dictionary/definitions/controllable) and [observable](/dictionary/definitions/observable),
      2. $\vect{z}_2$, which is controllable but unobservable,
      3. $\vect{z}_3$, which is uncontrollable but observable, and
      4. $\vect{z}_4$, which is uncontrollable and unobservable,

      such that the system takes the form

      $$\begin{bmatrix} \dot{\vect{z}}_1 \\ \dot{\vect{z}}_2 \\ \dot{\vect{z}}_3 \\ \dot{\vect{z}}_4 \end{bmatrix} = \begin{bmatrix} A_{11} & 0 & A_{13} & 0 \\ A_{21} & A_{22} & A_{23} & A_{24} \\ 0 & 0 & A_{33} & 0 \\ 0 & 0 & A_{43} & A_{44} \end{bmatrix} \begin{bmatrix} \vect{z}_1 \\ \vect{z}_2 \\ \vect{z}_3 \\ \vect{z}_4 \end{bmatrix} + \begin{bmatrix} B_1 \\ B_2 \\ 0 \\ 0 \end{bmatrix} \vect{u},$$

      $$\vect{y} = \begin{bmatrix} C_1 & 0 & C_3 & 0 \end{bmatrix} \begin{bmatrix} \vect{z}_1 \\ \vect{z}_2 \\ \vect{z}_3 \\ \vect{z}_4 \end{bmatrix}.$$
properties:
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) depends only on the [controllable](/dictionary/definitions/controllable) and [observable](/dictionary/definitions/observable) part:

    $$C (s I - A)\invs B = C_1 (s I - A_{11})\invs B_1.$$

    So $(A_{11}, B_1, C_1)$ is a [minimal realization](/dictionary/definitions/minimal-realization) of the transfer function.
  - |-
    The [eigenvalues](/dictionary/definitions/eigenvalue) of $A$ are the eigenvalues of the four diagonal blocks $A_{11}$, $A_{22}$, $A_{33}$, and $A_{44}$.
  - |-
    The system is [stabilizable](/dictionary/definitions/stabilizable) if and only if $A_{33}$ and $A_{44}$ are [Hurwitz](/dictionary/definitions/hurwitz-matrix), and [detectable](/dictionary/definitions/detectable) if and only if $A_{22}$ and $A_{44}$ are Hurwitz.
  - |-
    The first two parts, $\vect{z}_1$ and $\vect{z}_2$, span the controllable subspace, which is the [range](/dictionary/definitions/range-image) of the [controllability](/dictionary/definitions/controllable) matrix (see [Kalman rank condition](/dictionary/definitions/kalman-rank-condition)).
    The second and fourth parts, $\vect{z}_2$ and $\vect{z}_4$, span the unobservable subspace, which is the [null space](/dictionary/definitions/kernel) of the [observability](/dictionary/definitions/observable) matrix.
---
Each part may be empty, and the order of the parts differs between books.
