---
published: false
title: Locally Absolutely Continuous Function
term: locally absolutely continuous
applies_to: functions
levels:
  undergraduate:
    context: "real functions on an interval"
    text: |-
      Consider an interval $I$ and a function $f : I \to \reals$.
      The function $f$ is _locally absolutely continuous_ if, for every closed [bounded](/dictionary/definitions/bounded) interval $[a, b] \subset I$, the [restriction](/dictionary/definitions/restriction-of-function) of $f$ to $[a, b]$ is [absolutely continuous](/dictionary/definitions/absolutely-continuous).
  graduate:
    context: Lebesgue integration
    text: |-
      Consider an interval $I$ and a function $f : I \to \reals$.
      The function $f$ is _locally absolutely continuous_ if there is a function $g : I \to \reals$ such that

      1. the [Lebesgue integral](/dictionary/definitions/lebesgue-integral) $\int_a^b \abs{g(t)} \dt$ is finite for every closed [bounded](/dictionary/definitions/bounded) interval $[a, b] \subset I$, and
      2. for all $x, y \in I$,

         $$f(y) - f(x) = \int_x^y g(t) \dt.$$
properties:
  - |-
    Every [absolutely continuous](/dictionary/definitions/absolutely-continuous) function on an interval is locally absolutely continuous.
  - |-
    A function on a closed [bounded](/dictionary/definitions/bounded) interval $[a, b]$ is locally absolutely continuous if and only if it is [absolutely continuous](/dictionary/definitions/absolutely-continuous).
  - |-
    Every [locally Lipschitz continuous](/dictionary/definitions/locally-lipschitz-continuous) function on an interval is locally absolutely continuous.
  - |-
    Every locally absolutely continuous function is [continuous](/dictionary/definitions/continuous).
  - |-
    A locally absolutely continuous function $f : I \to \reals$ is [differentiable](/dictionary/definitions/differentiable) [almost everywhere](/dictionary/definitions/almost-everywhere), and

    $$f(y) - f(x) = \int_x^y f^{\prime}(t) \dt$$

    for all $x, y \in I$.
---
A function $f : I \to \reals^n$ is called locally absolutely continuous if each of its components is locally absolutely continuous.

Solutions of [differential equations](/dictionary/definitions/differential-equation) in the sense of Carathéodory are locally absolutely continuous: a [Carathéodory solution](/dictionary/definitions/caratheodory-solution) of $\dot{x} = f(t, x)$ is a locally absolutely continuous function $x$ on an interval such that $\dot{x}(t) = f(t, x(t))$ for almost every $t$ in the interval.
The word "locally" matters because a solution can be defined on an interval such as $[0, T)$ or $[0, \infty)$, on which the solution need not be [absolutely continuous](/dictionary/definitions/absolutely-continuous).
See [this example](/dictionary/examples/x-t-eq-1-over-1-minus-t-on-0-1-for-xdot-eq-x-squared).
