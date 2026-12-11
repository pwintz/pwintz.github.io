---
published: false
title: Kalman–Yakubovich–Popov Lemma
term: KYP lemma
applies_to: linear systems
synonyms: [Kalman–Yakubovich–Popov lemma, positive real lemma]
levels:
  graduate:
    text: |-
      Consider a [minimal realization](/dictionary/definitions/minimal-realization) $(A, B, C, D)$ of a square transfer matrix $G(s) = C (s I - A)\invs B + D$.
      The _KYP lemma_ is the theorem that $G$ is [positive real](/dictionary/definitions/positive-real) if and only if there are matrices $P = P\trans \succ 0$, $L$, and $W$ such that

      $$\begin{aligned} P A + A\trans P &= -L L\trans, \\ P B - C\trans &= -L W, \\ D + D\trans &= W\trans W. \end{aligned}$$
properties:
  - |-
    The three equations hold for some $L$ and $W$ if and only if $P$ satisfies the linear matrix inequality

    $$\begin{bmatrix} -P A - A\trans P & C\trans - P B \\ C - B\trans P & D + D\trans \end{bmatrix} \succeq 0.$$
  - |-
    $G$ is [strictly positive real](/dictionary/definitions/strictly-positive-real) if and only if the equations hold with the first equation replaced by $P A + A\trans P = -L L\trans - \varepsilon P$ for some $\varepsilon > 0$.
  - |-
    The function $V(\vect{x}) = \tfrac{1}{2} \vect{x}\trans P \vect{x}$ is a [storage function](/dictionary/definitions/storage-function) that proves the system is [passive](/dictionary/definitions/passive):

    $$\dot{V} = \vect{u}\trans \vect{y} - \tfrac{1}{2} \norm{L\trans \vect{x} + W \vect{u}}^2 \leq \vect{u}\trans \vect{y}.$$
  - |-
    In its general form, the KYP lemma states that a frequency-domain inequality for every $\omega$ holds if and only if a linear matrix inequality has a solution $P$.
    This turns frequency-domain stability tests, such as the [circle criterion](/dictionary/definitions/circle-criterion) and the Popov criterion, into [Lyapunov functions](/dictionary/definitions/lyapunov-function).
---
The lemma is named after Rudolf Kálmán, Vladimir Yakubovich, and Vasile Popov, who proved versions of it between 1961 and 1963.

Names vary between books: Khalil calls the [positive real](/dictionary/definitions/positive-real) version the _positive real lemma_ and the [strictly positive real](/dictionary/definitions/strictly-positive-real) version the _Kalman–Yakubovich–Popov lemma_.
