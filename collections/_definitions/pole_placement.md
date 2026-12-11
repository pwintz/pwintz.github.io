---
published: false
title: Pole Placement
term: pole placement
applies_to: linear control systems
synonyms: [eigenvalue assignment, pole assignment]
levels:
  undergraduate:
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) control system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with $n$ states, and a list of desired [closed-loop](/dictionary/definitions/closed-loop) [poles](/dictionary/definitions/pole) $\lambda_1, \dots, \lambda_n$ in which each complex pole appears together with its [complex conjugate](/dictionary/definitions/complex-conjugate).
      _Pole placement_ is the design of a [state feedback](/dictionary/definitions/state-feedback) $\vect{u} = -K \vect{x}$ such that the closed-loop matrix $A - B K$ has the [eigenvalues](/dictionary/definitions/eigenvalue) $\lambda_1, \dots, \lambda_n$.
properties:
  - |-
    Every list of $n$ desired poles (with complex poles in conjugate pairs) can be placed by some gain $K$ if and only if the system is [controllable](/dictionary/definitions/controllable).
  - |-
    _Ackermann's formula:_ For a controllable system with one input, the gain that places the poles at the roots of the desired [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) $\alpha_c(s)$ is

    $$K = \begin{bmatrix} 0 & \cdots & 0 & 1 \end{bmatrix} \mathcal{C}\invs \alpha_c(A),$$

    where $\mathcal{C}$ is the [controllability](/dictionary/definitions/controllable) matrix (see [Kalman rank condition](/dictionary/definitions/kalman-rank-condition)).
  - |-
    If the system has one input and is in [controllable canonical form](/dictionary/definitions/controllable-canonical-form), with [characteristic polynomial](/dictionary/definitions/characteristic-polynomial) $s^n + a_1 s^{n - 1} + \cdots + a_n$, then the gain that gives the [closed-loop](/dictionary/definitions/closed-loop) characteristic polynomial $s^n + \alpha_1 s^{n - 1} + \cdots + \alpha_n$ is

    $$K = \begin{bmatrix} \alpha_1 - a_1 & \alpha_2 - a_2 & \cdots & \alpha_n - a_n \end{bmatrix}.$$

    For example, see [placing the poles of $G(s) = s/(s^2 + 4)$ at $-2 \pm 2 i$ with state feedback](/dictionary/examples/placing-the-poles-of-g-s-eq-s-over-s-sq-plus-4).
  - |-
    If the system has one input, then the gain $K$ that places the poles is unique.
    With several inputs, many gains place the same poles.
  - |-
    The gain $L$ of a [Luenberger observer](/dictionary/definitions/luenberger-observer) is designed by pole placement for the dual system: $A - L C$ has the same [eigenvalues](/dictionary/definitions/eigenvalue) as $A\trans - C\trans L\trans$.
---
Pole placement fixes the [closed-loop](/dictionary/definitions/closed-loop) poles but not the closed-loop zeros, so the [step response](/dictionary/definitions/step-response) also depends on the zeros.

Poles placed far to the left of the imaginary axis need large gains, which can saturate the actuators and amplify [measurement noise](/dictionary/definitions/measurement-noise).
The [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator) chooses the poles by trading off the speed of the response against the size of the input instead.
