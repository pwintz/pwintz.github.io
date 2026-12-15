---
published: false
title: Linear–Quadratic Regulator
term: linear–quadratic regulator
applies_to: control laws
synonyms: [LQR, linear-quadratic regulator]
levels:
  high-school:
    text: |-
      Consider a system whose state should be kept at zero, such as a robot that balances upright, and a cost that adds up, over all future time, the squares of how far the state is from zero and of how much input is used.
      The _linear–quadratic regulator_ is the feedback [controller](/dictionary/definitions/controller) that makes this cost as small as possible, for a system whose equations are linear.
  undergraduate:
    context: optimal control of linear systems
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ and symmetric weight matrices $Q$ and $R$ such that $Q$ is [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) and $R$ is [positive definite](/dictionary/definitions/positive-definite-matrix).
      The _linear–quadratic regulator_ (LQR) is the [state feedback](/dictionary/definitions/state-feedback) $\vect{u} = -K \vect{x}$ whose input minimizes the quadratic cost

      $$J = \int_0^{\infty} \bigl( \vect{x}(t)\trans Q \vect{x}(t) + \vect{u}(t)\trans R \vect{u}(t) \bigr) \dt$$

      among all inputs, for every initial state $\vect{x}(0)$.
      The gain of the LQR is

      $$K = R\invs B\trans P,$$

      where $P$ is the positive semidefinite solution of the _algebraic Riccati equation_

      $$A\trans P + P A - P B R\invs B\trans P + Q = 0$$

      such that every [eigenvalue](/dictionary/definitions/eigenvalue) of $A - B K$ has a negative real part.
properties:
  - |-
    If the pair $(A, B)$ is [stabilizable](/dictionary/definitions/stabilizable) and the pair $(A, C)$ is [detectable](/dictionary/definitions/detectable), where $Q = C\trans C$, then the LQR makes the origin of the [closed loop](/dictionary/definitions/closed-loop) [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable).
  - |-
    The [minimum value](/dictionary/definitions/minimum-of-function) of the cost $J$ from the initial state $\vect{x}_0$ is $\vect{x}_0\trans P \vect{x}_0$.
  - |-
    The LQR is a [linear controller](/dictionary/definitions/linear-controller) and [static feedback](/dictionary/definitions/static-feedback).
---
"LQR" names both the [optimal control](/dictionary/definitions/optimal-control) problem (minimizing $J$ subject to the linear dynamics) and the feedback law that solves it.
The word "regulator" refers to the goal of driving the state to $\vect{0}$ ([regulation](/dictionary/definitions/regulation)).
[Kalman solved the problem in 1960](https://doi.org/10.1007/s12045-024-1309-5).

If the pair $(A, B)$ is [stabilizable](/dictionary/definitions/stabilizable) and the pair $(A, C)$ is [detectable](/dictionary/definitions/detectable), where $Q = C\trans C$, then the algebraic Riccati equation has exactly one [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix) solution $P$.

The LQR is [static feedback](/dictionary/definitions/static-feedback) because the gain $K$ is computed once, before the system runs.

### Robustness

For a system with one input, the [closed loop](/dictionary/definitions/closed-loop) with the gain $c K$ in place of $K$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable) for every $c \geq 1/2$, and the [phase margin](/dictionary/definitions/phase-margin) of the LQR loop is at least $60^\circ$.

### Discrete Time

For a discrete-time system $\vect{x}_{k+1} = A \vect{x}_k + B \vect{u}_k$ and the cost $\sum_{k=0}^{\infty} (\vect{x}_k\trans Q \vect{x}_k + \vect{u}_k\trans R \vect{u}_k)$, the LQR is $\vect{u}_k = -K \vect{x}_k$, with

$$K = (R + B\trans P B)\invs B\trans P A,$$

where $P$ is the stabilizing solution of the discrete-time algebraic Riccati equation

$$P = A\trans P A - A\trans P B (R + B\trans P B)\invs B\trans P A + Q.$$

### Finite Horizon

For a finite horizon $[0, T]$ and a terminal cost $\vect{x}(T)\trans Q_f \vect{x}(T)$, the optimal feedback is $\vect{u} = -R\invs B\trans P(t) \vect{x}$, with a gain that changes over time, where $P$ solves the Riccati [differential equation](/dictionary/definitions/differential-equation)

$$-\dot{P} = A\trans P + P A - P B R\invs B\trans P + Q, \qquad P(T) = Q_f.$$

### Output Feedback

The LQR needs the full state.
When only an output is measured, the LQR gain can be applied to the estimate of a [Kalman filter](/dictionary/definitions/kalman-filter), which gives the linear–quadratic–Gaussian (LQG) [controller](/dictionary/definitions/controller).
