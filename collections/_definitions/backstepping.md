---
published: false
title: Backstepping Control
term: backstepping
applies_to: nonlinear control design
synonyms: [backstepping control, integrator backstepping]
levels:
  graduate:
    text: |-
      Consider a nonlinear control system in _strict-feedback form_, such as

      $$\dot{\vect{\eta}} = f(\vect{\eta}) + g(\vect{\eta}) \xi, \qquad \dot{\xi} = u.$$

      _Backstepping_ is a recursive method for designing a stabilizing [feedback](/dictionary/definitions/feedback) for such a system.
      First, the state $\xi$ is treated as a _virtual control_ for the $\vect{\eta}$-subsystem, and a feedback $\xi = \varphi(\vect{\eta})$ is designed together with a [Lyapunov function](/dictionary/definitions/lyapunov-function) $V(\vect{\eta})$ that proves the feedback stabilizes $\vect{0}$.
      Then the input $u$ is designed to drive the error $z = \xi - \varphi(\vect{\eta})$ to $0$, with the Lyapunov function

      $$V_a(\vect{\eta}, \xi) = V(\vect{\eta}) + \tfrac{1}{2} \bigl(\xi - \varphi(\vect{\eta})\bigr)^2.$$
properties:
  - |-
    _Integrator backstepping lemma:_ Suppose that $\varphi(\vect{0}) = \vect{0}$ and

    $$\nabla V(\vect{\eta}) \cdot \bigl(f(\vect{\eta}) + g(\vect{\eta}) \varphi(\vect{\eta})\bigr) \leq -W(\vect{\eta})$$

    for a [positive definite function](/dictionary/definitions/positive-definite-function) $W$.
    Then, for every $k > 0$, the feedback

    $$u = \nabla \varphi(\vect{\eta}) \cdot \bigl(f(\vect{\eta}) + g(\vect{\eta}) \xi\bigr) - \nabla V(\vect{\eta}) \cdot g(\vect{\eta}) - k \bigl(\xi - \varphi(\vect{\eta})\bigr)$$

    gives $\dot{V}_a \leq -W(\vect{\eta}) - k \bigl(\xi - \varphi(\vect{\eta})\bigr)^2$, so the origin is [asymptotically stable](/dictionary/definitions/asymptotically-stable).
    For example, see [backstepping for $\dot{x}_1 = x_1^2 + x_2$, $\dot{x}_2 = u$](/dictionary/examples/backstepping-for-dot-x1-eq-x1-sq-plus-x2-dot-x2-eq-u).
  - |-
    For a system in strict-feedback form with $n$ integrators,

    $$\dot{x}_i = f_i(x_1, \dots, x_i) + g_i(x_1, \dots, x_i) x_{i + 1}, \quad i = 1, \dots, n,$$

    where $x_{n + 1} = u$ and each $g_i$ is nonzero, the lemma is applied $n$ times, "stepping back" from $x_1$ to the input.
  - |-
    Backstepping does not need to cancel the nonlinearities of the system, as [feedback linearization](/dictionary/definitions/feedback-linearizable) does, so it can keep nonlinearities that help stabilize the system.
  - |-
    Each step needs the derivative of the previous virtual control, so the expressions grow quickly with the number of steps.
---
Backstepping was developed in the early 1990s, and the book _Nonlinear and Adaptive Control Design_ by Krstić, Kanellakopoulos, and Kokotović (1995) extended it to _adaptive backstepping_, for systems with unknown parameters.
