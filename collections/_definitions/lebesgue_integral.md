---
published: false
title: Lebesgue Integral
term: Lebesgue integral
applies_to: measurable functions
background: |-
  A [Riemann integral](/dictionary/definitions/riemann-integral) cuts the domain of a function into small intervals and adds up the areas of thin rectangles over them.
  For a function that jumps too often, those sums do not approach any one number.
  The Lebesgue integral instead groups together the points where the function has similar values, however scattered those points are, and measures the size of each group.
levels:
  high-school:
    text: |-
      Consider an interval $X$ of finite length and a [monotonic](/dictionary/definitions/monotonic-function) function $f$ on $X$ such that $f(x) \geq 0$ for every $x$ in $X$.

      Choose numbers $c_1, c_2, \dots, c_n$ such that $0 \leq c_1 < c_2 < \dots < c_n$.
      For each $x$ in $X$, let $s(x)$ be the largest of the numbers $c_1, c_2, \dots, c_n$ that is less than or equal to $f(x)$, or $0$ if all of them are greater than $f(x)$.
      The function $s$ is called a _simple function_ because it has only finitely many values.

      For each $k$, let $A_k$ be the set of numbers $x$ in $X$ such that $s(x) = c_k$.
      Because $f$ is monotonic, $A_k$ is an interval or is empty.
      Let $\mu(A_k)$ be the length of $A_k$, which is $0$ if $A_k$ is empty.
      The integral of $s$ is the area under the graph of $s$:

      $$\int s \diff{\mu} = \sum_{k=1}^{n} c_k \, \mu(A_k) = c_1 \, \mu(A_1) + c_2 \, \mu(A_2) + \dots + c_n \, \mu(A_n).$$

      The _Lebesgue integral_ of $f$, written $\int f \diff{\mu}$, is the smallest number such that

      $$\int s \diff{\mu} \leq \int f \diff{\mu} \quad \text{for every choice of } c_1, c_2, \dots, c_n.$$
    caveat: >-
      If $\int s \diff{\mu}$ can be as large as we like, then there is no such number, and the Lebesgue integral of $f$ is $\infty$.
      If $f$ is not monotonic, then $A_k$ can be made up of several intervals, or can be so scattered that its length is hard to define.
      The undergraduate level covers these functions, and functions that have negative values.
    figure:
      widget: lebesgue-integral
      params:
        fn: square
        n: 4
        functions: [square, one-over-sqrt-x]
      alt: "The graph of a monotonic function f(x) ≥ 0 and, below it, the graph of a simple function s(x) with n values c₁, …, cₙ, where s(x) is the largest of the values that is at most f(x). For one chosen value cₖ, the interval Aₖ where s(x) = cₖ is marked on the x-axis, and the area cₖ μ(Aₖ) above it is shaded. The function can be chosen from x² on [0, 1] and 1/√x on (0, 1]. The number of values can be changed from 1 to 40, and each value can be moved up and down. A box adds up the integral of s, which approaches the integral of f from below as n increases."
  undergraduate:
    context: functions of a real variable
    text: |-
      Consider a [measurable set](/dictionary/definitions/measurable-set) $X \subseteq \reals$, such as an interval, and let $\mu$ be the [Lebesgue measure](/dictionary/definitions/lebesgue-measure), so that $\mu(A)$ is the total length of a set $A$.
      A _simple function_ on $X$ is a function $s : X \to [0, \infty)$ that has only finitely many values $c_1, \dots, c_n$, such that the set $A_k = \setdef{x \in X \suchthat s(x) = c_k}$ is measurable for each $k$.
      If $s$ has the $n$ values $c_1, \dots, c_n$, then the integral of $s$ is

      $$\int s \diff{\mu} = \sum_{k=1}^{n} c_k \, \mu(A_k),$$

      where $0 \cdot \infty = 0$.

      Consider a [measurable function](/dictionary/definitions/measurable-map) $f : X \to [0, \infty)$.
      The _Lebesgue integral_ of $f$ is the [supremum](/dictionary/definitions/supremum) of the integrals of the simple functions below $f$:

      $$\int f \diff{\mu} = \sup \setdef{\int s \diff{\mu} \suchthat s \text{ is a simple function on } X \text{ and } s \leq f}.$$

      Now, consider a measurable function $f : X \to \reals$, which can have negative values.
      Let $f^{+} = \max(f, 0)$ and $f^{-} = \max(-f, 0)$, so that $f = f^{+} - f^{-}$.
      The function $f$ is _Lebesgue integrable_ if the integrals of $f^{+}$ and $f^{-}$ are both finite, and then the _Lebesgue integral_ of $f$ is

      $$\int f \diff{\mu} = \int f^{+} \diff{\mu} - \int f^{-} \diff{\mu}.$$
    figure:
      widget: lebesgue-integral
      params:
        fn: sine-squared
        n: 4
      alt: "The graph of a function f(x) ≥ 0 and, below it, the graph of a simple function s(x) with n values c₁, …, cₙ, where s(x) is the largest of the values that is at most f(x). For one chosen value cₖ, the set Aₖ where s(x) = cₖ is marked on the x-axis, and the area cₖ μ(Aₖ) above it is shaded. For sin²(x), the sets Aₖ have several pieces. The function can be chosen from x² on [0, 1], sin²(x) on [0, 2π], and 1/√x on (0, 1]. The number of values can be changed from 1 to 40, and each value can be moved up and down. A box adds up the integral of s, which approaches the integral of f from below as n increases."
  graduate:
    context: measure theory
    text: |-
      Consider a [measure space](/dictionary/definitions/measure-space) $(X, \mathcal{F}, \mu)$.
      A _simple function_ on $X$ is a function $s : X \to [0, \infty)$ that has only finitely many values $c_1, \dots, c_n$, such that $A_k = \setdef{x \in X \suchthat s(x) = c_k} \in \mathcal{F}$ for each $k$.
      If $s$ has the $n$ values $c_1, \dots, c_n$, then the integral of $s$ is

      $$\int s \diff{\mu} = \sum_{k=1}^{n} c_k \, \mu(A_k),$$

      where $0 \cdot \infty = 0$.

      Consider a [measurable function](/dictionary/definitions/measurable-map) $f : X \to [0, \infty]$.
      The _Lebesgue integral_ of $f$ with respect to $\mu$ is the [supremum](/dictionary/definitions/supremum) of the integrals of the simple functions below $f$:

      $$\int f \diff{\mu} = \sup \setdef{\int s \diff{\mu} \suchthat s \text{ is a simple function on } X \text{ and } s \leq f}.$$

      Now, consider a measurable function $f : X \to [-\infty, \infty]$, which can have negative values.
      Let $f^{+} = \max(f, 0)$ and $f^{-} = \max(-f, 0)$, so that $f = f^{+} - f^{-}$.
      The function $f$ is _Lebesgue integrable_ if the integrals of $f^{+}$ and $f^{-}$ are both finite, and then the _Lebesgue integral_ of $f$ is

      $$\int f \diff{\mu} = \int f^{+} \diff{\mu} - \int f^{-} \diff{\mu}.$$
properties:
  - |-
    If $f$ is [Riemann integrable](/dictionary/definitions/riemann-integral) on $[a, b]$, then $f$ is Lebesgue integrable on $[a, b]$, and the two integrals are equal.
  - |-
    A [measurable function](/dictionary/definitions/measurable-map) $f$ is _Lebesgue integrable_ if and only if

    $$\int \abs{f} \diff{\mu} < \infty.$$
  - |-
    The Lebesgue integral is [linear](/dictionary/definitions/linear-map): if $f$ and $g$ are Lebesgue integrable, then for all [real numbers](/dictionary/definitions/real-number) $a$ and $b$,

    $$\int (a f + b g) \diff{\mu} = a \int f \diff{\mu} + b \int g \diff{\mu}.$$
  - |-
    If $f$ is Lebesgue integrable and $g$ is a [measurable function](/dictionary/definitions/measurable-map) that equals $f$ [almost everywhere](/dictionary/definitions/almost-everywhere), then $f$ and $g$ have the same Lebesgue integral.
---
### Comparison with the Riemann Integral

A Riemann sum cuts the domain of $f$ into intervals, so $f$ must be nearly constant on most of the short intervals.
The sum $\sum_k c_k \, \mu(A_k)$ starts from the values $c_k$ instead, and each set $A_k$ can be scattered across the domain.
For this reason, some functions have a Lebesgue integral but no [Riemann integral](/dictionary/definitions/riemann-integral).
See [this example](/dictionary/examples/dirichlet-function-on-0-1).

### Comparison with the Improper Integral

If $f \geq 0$ has an [improper integral](/dictionary/definitions/improper-integral), then the Lebesgue integral of $f$ has the same value.
If $f$ has both positive and negative values, then $f$ can have an improper integral without being Lebesgue integrable, because the integrals of $f^{+}$ and $f^{-}$ can both be infinite.
See [this example](/dictionary/examples/sin-x-over-x-on-0-infinity).

### Limits of Integrals

Consider [measurable functions](/dictionary/definitions/measurable-map) $f_1, f_2, f_3, \dots$ that converge to a function $f$ at every point.
Each of the following conditions is enough for

$$\lim_{n \to \infty} \int f_n \diff{\mu} = \int f \diff{\mu}.$$

- **Monotone convergence theorem:** The functions are nonnegative and increasing, that is, $0 \leq f_1 \leq f_2 \leq f_3 \leq \dots$.
- **Dominated convergence theorem:** There exists a Lebesgue integrable function $g$ such that $\abs{f_n} \leq g$ for every $n$.
