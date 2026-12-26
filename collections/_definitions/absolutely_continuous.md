---
title: Absolutely Continuous Function
term: absolutely continuous
applies_to: functions
levels:
  undergraduate:
    context: "real functions on an interval"
    text: |-
      Consider an interval $I$, a function $f : I \to \reals$, and finite collections of disjoint open intervals $(x_1, y_1), \dots, (x_n, y_n)$ contained in $I$.
      The function $f$ is _absolutely continuous_ if for every $\varepsilon > 0$, there exists $\delta > 0$ such that whenever such a collection has total length

      $$\sum_{k=1}^n (y_k - x_k) < \delta,$$

      the total change of $f$ satisfies

      $$\sum_{k=1}^n \abs{f(y_k) - f(x_k)} < \varepsilon.$$
  graduate:
    context: Lebesgue integration
    text: |-
      Consider an interval $I$ and a function $f : I \to \reals$.
      The function $f$ is _absolutely continuous_ if there is a function $g : I \to \reals$ such that

      1. the Lebesgue integral $\int_a^b \abs{g(t)} \dt$ is finite for every closed [bounded](/dictionary/definitions/bounded) interval $[a, b] \subset I$,
      2. for all $x, y \in I$,

         $$f(y) - f(x) = \int_x^y g(t) \dt,$$

         and
      3. for every $\varepsilon > 0$, there exists $\delta > 0$ such that, if $E \subset I$ is a [measurable set](/dictionary/definitions/measurable-set) and the Lebesgue measure of $E$ is less than $\delta$, then

         $$\int_E \abs{g(t)} \dt < \varepsilon.$$
properties:
  - |-
    An absolutely continuous function $f : I \to \reals$ is [differentiable](/dictionary/definitions/differentiable) [almost everywhere](/dictionary/definitions/almost-everywhere), and

    $$f(y) - f(x) = \int_x^y f^{\prime}(t) \dt$$

    for all $x, y \in I$.
  - |-
    On a closed [bounded](/dictionary/definitions/bounded) interval $[a, b]$, a function $f$ is absolutely continuous if and only if there is a Lebesgue integrable function $g$ on $[a, b]$ such that

    $$f(x) = f(a) + \int_a^x g(t) \dt$$

    for every $x \in [a, b]$.
  - |-
    Every absolutely continuous function is [uniformly continuous](/dictionary/definitions/uniformly-continuous).
  - |-
    Every absolutely continuous function on a bounded interval has [bounded](/dictionary/definitions/bounded) variation.
---
