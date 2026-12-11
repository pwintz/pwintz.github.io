---
published: false
title: State-Space Representation
term: state-space representation
applies_to: control systems
synonyms: [state-space model, state-space form]
levels:
  undergraduate:
    context: linear time-invariant systems
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system with an [input](/dictionary/definitions/input-control-system) $\vect{u}(t) \in \reals^m$ and an [output](/dictionary/definitions/output-control-system) $\vect{y}(t) \in \reals^p$.
      A _state-space representation_ of the system is a pair of equations

      $$\begin{aligned} \dot{\vect{x}} &= A \vect{x} + B \vect{u}, \\ \vect{y} &= C \vect{x} + D \vect{u}, \end{aligned}$$

      that determines the output from the input and the initial [state](/dictionary/definitions/state-control-system) $\vect{x}(0) \in \reals^n$, where $A$ is an $n \times n$ matrix, $B$ is an $n \times m$ matrix, $C$ is a $p \times n$ matrix, and $D$ is a $p \times m$ matrix.
  graduate:
    context: nonlinear systems
    text: |-
      Consider a system with an input $\vect{u}(t) \in \reals^m$ and an output $\vect{y}(t) \in \reals^p$.
      A _state-space representation_ of the system is a pair of equations

      $$\begin{aligned} \dot{\vect{x}} &= f(\vect{x}, \vect{u}), \\ \vect{y} &= h(\vect{x}, \vect{u}), \end{aligned}$$

      that determines the output from the input and the initial state $\vect{x}(0) \in \reals^n$, where $f : \reals^n \times \reals^m \to \reals^n$ and $h : \reals^n \times \reals^m \to \reals^p$.
properties:
  - |-
    The solution of the linear state equation is

    $$\vect{x}(t) = e^{A t} \vect{x}(0) + \int_0^t e^{A (t - \tau)} B \vect{u}(\tau) \diff{\tau},$$

    where $e^{A t}$ is the [matrix exponential](/dictionary/definitions/matrix-exponential).
  - |-
    The [transfer function](/dictionary/definitions/transfer-function) of a linear state-space representation is

    $$G(s) = C (s I - A)\invs B + D.$$
  - |-
    A system has many state-space representations.
    If $T$ is an [invertible](/dictionary/definitions/invertible-matrix) $n \times n$ matrix, then the change of [variables](/dictionary/definitions/variable) $\vect{z} = T \vect{x}$ turns $(A, B, C, D)$ into $(T A T\invs, T B, C T\invs, D)$, which has the same [transfer function](/dictionary/definitions/transfer-function).
  - |-
    Every [pole](/dictionary/definitions/pole) of the [transfer function](/dictionary/definitions/transfer-function) is an [eigenvalue](/dictionary/definitions/eigenvalue) of $A$.
    If the representation is a [minimal realization](/dictionary/definitions/minimal-realization), then the poles are exactly the eigenvalues of $A$.
    For example, see [the transfer function $G(s) = (s + 1)/(s^2 + 3 s + 2)$](/dictionary/examples/g-s-eq-s-plus-1-over-s-sq-plus-3s-plus-2), whose [controllable canonical form](/dictionary/definitions/controllable-canonical-form) has the eigenvalue $-1$, which is not a pole.
---
### Names of the parts

The first equation is the _state equation_, and the second is the _output equation_.
The matrix $A$ is the _system matrix_ (or _state matrix_), $B$ is the _input matrix_, $C$ is the _output matrix_, and $D$ is the _feedthrough matrix_ (or _direct transmission matrix_).
Many systems have $D = 0$, and the representation is then written as the triple $(A, B, C)$.

### State space vs. state-space representation

The _state space_ is the set of states, such as $\reals^n$ or a [manifold](/dictionary/definitions/manifold) $\mathcal{X}$, while a _state-space representation_ is a set of equations.
The hyphen in "state-space representation" joins "state space" into one adjective.

### Higher-order equations

A [differential equation](/dictionary/definitions/differential-equation) of order $n$ in one [variable](/dictionary/definitions/variable) can be written in state-space form by taking the variable and its first $n - 1$ derivatives as the states, as in the [controllable canonical form](/dictionary/definitions/controllable-canonical-form).
