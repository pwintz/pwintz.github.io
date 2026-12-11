---
published: false
title: Strictly Positive Real Transfer Function
term: strictly positive real
applies_to: transfer functions
synonyms: [SPR]
levels:
  undergraduate:
    text: |-
      Consider a proper rational [transfer function](/dictionary/definitions/transfer-function) $G(s)$ (or a square matrix of such functions).
      The transfer function $G$ is _strictly positive real_ if, for some $\varepsilon > 0$, the shifted transfer function $G(s - \varepsilon)$ is [positive real](/dictionary/definitions/positive-real).
properties:
  - |-
    Every strictly positive real [transfer function](/dictionary/definitions/transfer-function) is [positive real](/dictionary/definitions/positive-real).
  - |-
    A [transfer function](/dictionary/definitions/transfer-function) $G$ with one input and one output is strictly positive real if and only if

    1. every [pole](/dictionary/definitions/pole) of $G$ has negative real part,
    2. $\operatorname{Re}\bigl(G(i \omega)\bigr) > 0$ for every real $\omega$, and
    3. either $G(\infty) > 0$, or $G(\infty) = 0$ and $\lim_{\omega \to \infty} \omega^2 \operatorname{Re}\bigl(G(i \omega)\bigr) > 0$.
  - |-
    If $G$ is strictly positive real and $(A, B, C, D)$ is a [minimal realization](/dictionary/definitions/minimal-realization) of $G$, then the system is [strictly passive](/dictionary/definitions/strictly-passive).
  - |-
    The [Kalman–Yakubovich–Popov lemma](/dictionary/definitions/kyp-lemma) characterizes strictly positive real [transfer functions](/dictionary/definitions/transfer-function) by the equations

    $$P A + A\trans P = -L L\trans - \varepsilon P, \qquad P B - C\trans = -L W, \qquad D + D\trans = W\trans W$$

    for some $P \succ 0$, $L$, $W$, and $\varepsilon > 0$.
  - |-
    The first-order lag $1/(s + 1)$ is strictly positive real.
    For example, see [the first-order lag $\dot{x} = -x + u$, $y = x$](/dictionary/examples/first-order-lag-xdot-eq-minus-x-plus-u-y-eq-x).
---
Definitions of strict [positive realness](/dictionary/definitions/positive-real) vary between books.
Some books require $\operatorname{Re}\bigl(G(i \omega)\bigr) \geq \delta > 0$ for every $\omega$, including $\omega \to \infty$, which excludes strictly proper [transfer functions](/dictionary/definitions/transfer-function) such as $1/(s + 1)$; such functions are then called _weakly_ strictly positive real, and the stronger property is called _strongly_ strictly positive real.

Strictly positive real transfer functions appear in [adaptive control](/dictionary/definitions/adaptive-control), where the error equation of a [model reference adaptive controller](/dictionary/definitions/model-reference-adaptive-control) must be strictly positive real, and in absolute stability, such as the [circle criterion](/dictionary/definitions/circle-criterion).
