---
published: false
title: Absolutely Continuous vs. Locally Absolutely Continuous
kind: hierarchy
areas: [analysis, differential-equations]
summary: >
  Absolute continuity and local absolute continuity are conditions under which a function on an interval is the integral of its derivative, so they are used for solutions of [differential equations](/dictionary/definitions/differential-equation) whose right-hand sides are not continuous.
  An [absolutely continuous](/dictionary/definitions/absolutely-continuous) function satisfies one ε–δ condition on its whole domain.
  A [locally absolutely continuous](/dictionary/definitions/locally-absolutely-continuous) function needs only to be absolutely continuous on each closed [bounded](/dictionary/definitions/bounded) interval in its domain, so the δ that works for a given ε can be different for each interval, and no single δ needs to work on the whole domain.
relation: absolutely continuous ⊂ locally absolutely continuous ⊂ continuous
terms:
  - absolutely_continuous
  - locally_absolutely_continuous
examples:
  - example: x_to_sqrt_x_on_0_1
    why: >-
      Because $[0, 1]$ is a closed bounded interval, $x \mapsto \sqrt{x}$ on $[0, 1]$ is absolutely continuous and locally absolutely continuous, even though its derivative is unbounded near $0$.
  - example: f_x_eq_x_on_reals
    why: >-
      The function $f(x) = x$ on $\reals$ is absolutely continuous even though $\reals$ is unbounded, because $\delta = \varepsilon$ works on all of $\reals$.
  - example: x_sq_on_reals
    why: >-
      The function $f(x) = x^2$ is absolutely continuous on each interval $[-R, R]$, with $\delta = \varepsilon / (2R)$, but this $\delta$ shrinks to $0$ as $R \to \infty$, so no single $\delta$ works on all of $\reals$.
  - example: x_to_sin_1_x_on_0_1
    why: >-
      The function $x \mapsto \sin(1/x)$ is Lipschitz continuous with constant $1/a^2$ on each interval $[a, 1]$ such that $a > 0$, so $\delta = a^2 \varepsilon$ works on $[a, 1]$, but this $\delta$ shrinks to $0$ as $a \to 0$, the endpoint missing from $(0, 1]$.
  - example: x_t_eq_1_over_1_minus_t_on_0_1_for_xdot_eq_x_squared
    why: >-
      The solution $x(t) = 1/(1 - t)$ is Lipschitz continuous with constant $1/(1 - b)^2$ on each interval $[0, b]$ such that $b < 1$, so $\delta = (1 - b)^2 \varepsilon$ works on $[0, b]$, but this $\delta$ shrinks to $0$ as $b \to 1$, the endpoint missing from $[0, 1)$.
  - example: the_cantor_function_on_0_1
    why: >-
      The Cantor function is neither absolutely continuous nor locally absolutely continuous, because the two terms agree on the closed bounded interval $[0, 1]$, and the Cantor function is not absolutely continuous on $[0, 1]$.
see_also:
  - continuity_locally_Lipschitz_vs_Lipschitz
  - continuity_absolute_vs_Lipschitz
  - continuity_uniform_vs_absolute
  - types_of_continuous
---
## Notes

### Closed bounded intervals

On a closed [bounded](/dictionary/definitions/bounded) interval $[a, b]$, [absolutely continuous](/dictionary/definitions/absolutely-continuous) and [locally absolutely continuous](/dictionary/definitions/locally-absolutely-continuous) are equivalent, because $[a, b]$ is itself a closed bounded interval in $[a, b]$.
So the difference appears only on intervals that are unbounded or missing an endpoint, such as $(0, 1]$, $[0, 1)$, or $[0, \infty)$.

### Bounded intervals

On a bounded interval $I$, a locally absolutely continuous function $f$ is absolutely continuous if and only if

$$\int_I \abs{f^{\prime}(t)} \dt < \infty.$$

See [this example](/dictionary/examples/x-to-sin-1-x-on-0-1), for which this integral is infinite.
On an unbounded interval, a finite integral is still enough for absolute continuity, but it is not needed.
See [this example](/dictionary/examples/f-x-eq-x-on-reals), which is absolutely continuous on $\reals$, though the integral of $\abs{f^{\prime}}$ over $\reals$ is infinite.

### The graduate definitions

At the graduate level, a locally absolutely continuous function $f$ and an absolutely continuous function $f$ are both integrals of a function $g$:

$$f(y) - f(x) = \int_x^y g(t) \dt.$$

An absolutely continuous function also satisfies a condition on the whole interval $I$: the integral of $\abs{g}$ is small over every set of small measure in $I$.

### Solutions of differential equations

A [Carathéodory solution](/dictionary/definitions/caratheodory-solution) of a [differential equation](/dictionary/definitions/differential-equation) is locally absolutely continuous, because a solution can be defined on an interval, such as $[0, T)$ or $[0, \infty)$, on which the solution is not absolutely continuous.
See [this example](/dictionary/examples/x-t-eq-1-over-1-minus-t-on-0-1-for-xdot-eq-x-squared), a solution that blows up in finite time.
[Hybrid arcs](/dictionary/definitions/hybrid-arc) are locally absolutely continuous between jumps for the same reason.
