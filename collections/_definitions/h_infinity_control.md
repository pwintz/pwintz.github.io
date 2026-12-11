---
published: false
title: H∞ Control
term: H∞ control
applies_to: robust control design
synonyms: ['$\mathcal{H}_{\infty}$ control', H-infinity control]
levels:
  graduate:
    text: |-
      Consider a _generalized plant_ with an [exogenous input](/dictionary/definitions/exogenous-input) $\vect{w}$ (such as [disturbances](/dictionary/definitions/disturbance), references, and noise), a [control input](/dictionary/definitions/control-input) $\vect{u}$, a performance output $\vect{z}$ (such as weighted errors), and a [measured output](/dictionary/definitions/output-control-system) $\vect{y}$.
      For a [controller](/dictionary/definitions/controller) $\vect{u} = K(s) \vect{y}$, let $T_{zw}(s)$ be the [closed-loop](/dictionary/definitions/closed-loop) [transfer function](/dictionary/definitions/transfer-function) from $\vect{w}$ to $\vect{z}$.
      _H∞ control_ is the design of a controller $K$ that makes the closed loop internally stable and minimizes the H∞ [norm](/dictionary/definitions/norm) of $T_{zw}$,

      $$\norm{T_{zw}}_{\infty} = \sup_{\omega \in \reals} \bar{\sigma}\bigl(T_{zw}(i \omega)\bigr),$$

      where $\bar{\sigma}$ is the largest [singular value](/dictionary/definitions/singular-value).
properties:
  - |-
    The H∞ [norm](/dictionary/definitions/norm) of a stable [transfer function](/dictionary/definitions/transfer-function) is its [$L^2$ gain](/dictionary/definitions/finite-l2-gain): the largest ratio $\norm{\vect{z}}_{L^2} / \norm{\vect{w}}_{L^2}$ over all inputs $\vect{w}$ with finite energy.
    So H∞ control minimizes the worst-case amplification of the [exogenous inputs](/dictionary/definitions/exogenous-input).
  - |-
    By the [small gain theorem](/dictionary/definitions/small-gain-theorem), if $\norm{T_{zw}}_{\infty} < \gamma$, then the [closed loop](/dictionary/definitions/closed-loop) stays stable when an unknown stable system $\Delta$ with $\norm{\Delta}_{\infty} \leq 1/\gamma$ is connected from $\vect{z}$ to $\vect{w}$.
    This makes H∞ control a method of robust control.
  - |-
    In _mixed-sensitivity_ design, the performance output weights the [sensitivity function](/dictionary/definitions/sensitivity-function) $S$ and the [complementary sensitivity function](/dictionary/definitions/complementary-sensitivity-function) $T$ by chosen weights $W_1$ and $W_2$, and the design minimizes

    $$\norm{\begin{bmatrix} W_1 S \\ W_2 T \end{bmatrix}}_{\infty}.$$
  - |-
    For a given $\gamma$, a [controller](/dictionary/definitions/controller) such that $\norm{T_{zw}}_{\infty} < \gamma$ can be found by solving two Riccati equations (Doyle, Glover, Khargonekar, and Francis, 1989) or a linear matrix inequality, and the minimum is found by searching over $\gamma$.
---
$\mathcal{H}_{\infty}$ is the Hardy space of functions that are [analytic](/dictionary/definitions/analytic) and [bounded](/dictionary/definitions/bounded) in the open right half-plane, and its [norm](/dictionary/definitions/norm) is the [supremum](/dictionary/definitions/supremum) of the magnitude on the imaginary axis.

H∞ control was introduced by George Zames in 1981.
It minimizes a worst case, while [H2 control](/dictionary/definitions/h2-control) minimizes an average (the response to white noise).
