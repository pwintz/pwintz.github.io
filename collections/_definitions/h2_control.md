---
published: false
title: H2 Control
term: H2 control
applies_to: optimal control design
synonyms: ['$\mathcal{H}_2$ control']
levels:
  graduate:
    text: |-
      Consider a _generalized plant_ with an [exogenous input](/dictionary/definitions/exogenous-input) $\vect{w}$, a [control input](/dictionary/definitions/control-input) $\vect{u}$, a performance output $\vect{z}$, and a [measured output](/dictionary/definitions/output-control-system) $\vect{y}$.
      For a [controller](/dictionary/definitions/controller) $\vect{u} = K(s) \vect{y}$, let $T_{zw}(s)$ be the [closed-loop](/dictionary/definitions/closed-loop) [transfer function](/dictionary/definitions/transfer-function) from $\vect{w}$ to $\vect{z}$.
      _H2 control_ is the design of a controller $K$ that makes the closed loop internally stable and minimizes the H2 [norm](/dictionary/definitions/norm) of $T_{zw}$,

      $$\norm{T_{zw}}_2 = \left(\frac{1}{2 \pi} \int_{-\infty}^{\infty} \traceOf{T_{zw}(i \omega)^{\ast} T_{zw}(i \omega)} \diff{\omega}\right)^{1/2}.$$
properties:
  - |-
    If $\vect{w}$ is white noise with unit intensity, then $\norm{T_{zw}}_2^2$ is the [steady-state](/dictionary/definitions/steady-state) mean square of the performance output, $\lim_{t \to \infty} \mathbb{E}\bigl[\norm{\vect{z}(t)}^2\bigr]$.
  - |-
    By Parseval's theorem, the square of the H2 [norm](/dictionary/definitions/norm) is the energy of the [impulse response](/dictionary/definitions/impulse-response) $h$ of $T_{zw}$:

    $$\norm{T_{zw}}_2^2 = \int_0^{\infty} \traceOf{h(t)\trans h(t)} \dt.$$
  - |-
    If $T(s) = C (s I - A)\invs B$ is stable, then

    $$\norm{T}_2^2 = \traceOf{C W_c C\trans} = \traceOf{B\trans W_o B},$$

    where $W_c$ is the [controllability Gramian](/dictionary/definitions/controllability-gramian) and $W_o$ is the [observability Gramian](/dictionary/definitions/observability-gramian).
  - |-
    The H2 [norm](/dictionary/definitions/norm) is finite only if $T_{zw}$ is strictly proper, which means that $T_{zw}(s) \to 0$ as $\abs{s} \to \infty$.
  - |-
    The [linear–quadratic–Gaussian](/dictionary/definitions/linear-quadratic-gaussian) problem is an H2 control problem, in which $\vect{w}$ contains the process noise and the [measurement noise](/dictionary/definitions/measurement-noise), and $\vect{z}$ contains the weighted state and input.
---
$\mathcal{H}_2$ is the Hardy space of functions that are [analytic](/dictionary/definitions/analytic) in the open right half-plane and square integrable on the imaginary axis.

H2 control minimizes an average (the response to white noise), while [H∞ control](/dictionary/definitions/h-infinity-control) minimizes a worst case.
