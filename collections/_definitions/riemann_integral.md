---
title: Riemann Integral
term: Riemann integral
applies_to: bounded functions on intervals
levels:
  high-school:
    text: |-
      Consider a [continuous](/dictionary/definitions/continuous) function $f$ on an interval $[a, b]$.
      Divide $[a, b]$ into $n$ subintervals of equal width $\Delta x = (b - a)/n$, numbered $1, 2, \dots, n$ from left to right.
      In each subinterval $k$, choose a number $t_k$, such as the midpoint.
      The rectangle over subinterval $k$ with height $f(t_k)$ has area $f(t_k) \, \Delta x$.
      The sum of these areas is called a _Riemann sum_:

      $$\sum_{k = 1}^{n} f(t_k) \, \Delta x = f(t_1) \, \Delta x + f(t_2) \, \Delta x + \dots + f(t_n) \, \Delta x.$$

      The _Riemann integral_ of $f$ from $a$ to $b$ is the [limit](/dictionary/definitions/limit-of-sequence) of the Riemann sums as $n$ grows:

      $$\int_a^b f(x) \dx = \lim_{n \to \infty} \sum_{k = 1}^{n} f(t_k) \, \Delta x.$$
    caveat: >-
      Where $f$ is negative, $f(t_k) \, \Delta x$ is negative, so the area of the rectangle is subtracted.
      Because $f$ is continuous, the limit exists and is the same for every choice of the numbers $t_k$.
      If $f$ is not continuous, the limit might not exist, or might depend on the choice.
    figure:
      widget: integral
      params: { riemann: true, functions: [half-plus-sine, square] }
      aspect: 5 / 4
      alt: "The graph of a function f and the rectangles of a Riemann sum from a to b, with the values of the sum and of the integral. The function can be chosen from one half plus sine of x and x squared. The endpoints a and b, the number of rectangles, and where each samples the function can be changed."
  undergraduate:
    text: |-
      Consider a [bounded](/dictionary/definitions/bounded) function $f : [a, b] \to \reals$.
      For a [partition](/dictionary/definitions/interval-partition) $a = x_0 < x_1 < \dots < x_n = b$ and points $t_k \in [x_{k-1}, x_k]$, the corresponding _Riemann sum_ is $\sum_{k = 1}^{n} f(t_k) (x_k - x_{k-1})$.
      The function $f$ is _Riemann integrable_, with _Riemann integral_ $I$, if the Riemann sums approach $I$ as the longest subinterval shrinks to $0$:

      $$\int_a^b f(x) \dx = \lim_{\max_k (x_k - x_{k-1}) \to 0} \; \sum_{k = 1}^{n} f(t_k) (x_k - x_{k-1}) = I.$$
    figure:
      widget: integral
      params: { riemann: true }
      aspect: 5 / 4
      caption: |-
        A Riemann sum of $f$ over $n$ equal subintervals of $[a, b]$, with the ends $x_k$ of the subintervals and the sample points $t_k$.
      alt: "The graph of a function f and the rectangles of a Riemann sum from a to b, with the values of the sum and of the integral. The function can be chosen from one half plus sine of x, x squared, and a step function that jumps from 5/4 to 1/2 at x = 3. The endpoints a and b, the number of rectangles, and where each samples the function can be changed."
properties:
  - |-
    Every [continuous](/dictionary/definitions/continuous) function on $[a, b]$ is Riemann integrable.
  - |-
    A [bounded](/dictionary/definitions/bounded) function is Riemann integrable if and only if its set of discontinuities has [measure zero](/dictionary/definitions/measure-zero) (Lebesgue's criterion).
---
