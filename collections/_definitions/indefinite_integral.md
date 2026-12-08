---
title: Indefinite Integral
term: indefinite integral
applies_to: functions
synonyms: ['$\int f(x) \dx$']
levels:
  high-school:
    text: |-
      Consider a function $f$ on an interval.
      The _indefinite integral_ of $f$ is the family of all of the [antiderivatives](/dictionary/definitions/antiderivative) of $f$, written

      $$\int f(x) \dx = F(x) + C,$$

      where $F$ is one antiderivative of $f$ and $C$ stands for an arbitrary constant.
properties:
  - |-
    The indefinite integral of $f$ is a family of functions, not a single function or number.
    Two members of the family differ by a constant, because two functions with the same derivative on an interval differ by a constant.
  - |-
    The derivative of every member of the indefinite integral of $f$ is $f$:

    $$\frac{\diff{}}{\dx} \int f(x) \dx = f(x).$$
  - |-
    By the fundamental theorem of calculus, if $f$ is [continuous](/dictionary/definitions/continuous), then the definite integral of $f$ from $a$ to $b$ is the change of a member $F$ of the indefinite integral of $f$:

    $$\int_a^b f(x) \dx = F(b) - F(a).$$
---
Many books use "indefinite integral" and "antiderivative" for the same thing, and write $\int 2x \dx = x^2$ for one antiderivative.
Others treat $\int f(x) \dx$ as the whole family of [antiderivatives](/dictionary/definitions/antiderivative), which is why "$+ C$" is written.
On a domain made of several intervals, such as the domain of $1/x$, the constant can differ on each interval, as in

$$\int \frac{1}{x} \dx = \ln \abs{x} + C.$$
