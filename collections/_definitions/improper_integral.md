---
title: Improper Integral
term: improper integral
applies_to: functions on unbounded intervals or with unbounded values
levels:
  undergraduate:
    text: |-
      Consider a function $f$ that is [Riemann integrable](/dictionary/definitions/riemann-integral) on $[a, t]$ for every $t > a$.
      The _improper integral_ of $f$ over $[a, \infty)$ is the limit

      $$\int_a^{\infty} f(x) \dx = \lim_{t \to \infty} \int_a^t f(x) \dx,$$

      when this limit exists.

      Now, consider a function $f$ on $(a, b]$ that is [unbounded](/dictionary/definitions/bounded) near $a$, but is Riemann integrable on $[t, b]$ for every $t$ such that $a < t < b$.
      The _improper integral_ of $f$ over $(a, b]$ is the [right limit](/dictionary/definitions/right-limit)

      $$\int_a^b f(x) \dx = \lim_{t \to a^{+}} \int_t^b f(x) \dx,$$

      when this limit exists.
      If $f$ is unbounded near $b$ instead, then the improper integral of $f$ over $[a, b)$ is the [left limit](/dictionary/definitions/left-limit)

      $$\int_a^b f(x) \dx = \lim_{t \to b^{-}} \int_a^t f(x) \dx,$$

      when this limit exists.
    figure:
      widget: improper-integral
      params:
        fn: one-over-x-squared
      alt: "Two plots, one above the other. The first shows a function f(x), with the area between its graph and the horizontal axis from the fixed endpoint of the interval to t. The second shows that integral as a function of t, with a line at its limit if the limit is a number. The value of t can be changed, and t can sweep toward the other end of the interval. The function can be chosen from six: 1/x² for x ≥ 1, with the limit 1; 1/x for x ≥ 1, with an infinite limit; sin(x)/x for x > 0, with the limit π/2; sin(x) for x ≥ 0, with no limit; 1/√x for 0 < x ≤ 1, with the limit 2; and 1/x for 0 < x ≤ 1, with an infinite limit. A box gives the integral at t, the limit, and the improper integral, or says that it does not exist."
properties:
  - |-
    The improper integral of $f$ over $[a, \infty)$ can exist even if the improper integral of its absolute value $\abs{f}$ is infinite:

    $$\int_a^{\infty} \abs{f(x)} \dx = \infty.$$
  - |-
    If the improper integral of $f$ exists but the improper integral of $\abs{f}$ is infinite, then $f$ has no [Lebesgue integral](/dictionary/definitions/lebesgue-integral).
---
### Functions Unbounded at an Interior Point

If $f$ is unbounded near a point $c$ between $a$ and $b$, then the improper integral of $f$ over $[a, b]$ is the sum of two improper integrals,

$$\int_a^b f(x) \dx = \int_a^c f(x) \dx + \int_c^b f(x) \dx,$$

when both of them exist.
For example, $1/x$ is unbounded near $0$, and its improper integral over $[-1, 1]$ does not exist because

$$\lim_{t \to 0^{+}} \int_t^1 \frac{1}{x} \dx = \lim_{t \to 0^{+}} (-\ln t) = \infty.$$

The areas on the two sides of $0$ do not cancel, because each limit must exist on its own.

### An Integral That Exists Only Because Areas Cancel

The function $(\sin x)/x$ has the improper integral

$$\int_0^{\infty} \frac{\sin x}{x} \dx = \frac{\pi}{2},$$

but the improper integral of its absolute value is infinite.

- **Why the first integral exists:** The regions between the graph and the $x$-axis are above the axis, then below it, then above it, and so on, and their areas decrease to $0$.
  Each region cancels part of the one before it, so the integral up to $t$ oscillates less and less as $t$ increases, and it converges.
- **Why the second integral is infinite:** With the absolute value, every region adds area.
  For $x$ between $(k - 1) \pi$ and $k \pi$, where $k = 1, 2, 3, \dots$, we have $1/x \geq 1/(k \pi)$, so the area of the $k$-th region is

  $$\int_{(k - 1) \pi}^{k \pi} \frac{\abs{\sin x}}{x} \dx \geq \frac{1}{k \pi} \int_{(k - 1) \pi}^{k \pi} \abs{\sin x} \dx = \frac{2}{k \pi}.$$

  The sum of these lower bounds is $2/\pi$ times the harmonic series $1 + 1/2 + 1/3 + \dots$, which [diverges](/dictionary/definitions/divergent-series), so the total area is infinite.

See [this example](/dictionary/examples/sin-x-over-x-on-0-infinity).
