---
published: false
title: Riemann Zeta Function
term: Riemann zeta function
applies_to: numbers
synonyms: ['$\zeta(s)$', zeta function]
levels:
  undergraduate:
    text: |-
      The _Riemann zeta function_ is the function of a [real number](/dictionary/definitions/real-number) $s > 1$ given by the [series](/dictionary/definitions/convergent-series)

      $$\zeta(s) = \sum_{n = 1}^{\infty} \frac{1}{n^s} = 1 + \frac{1}{2^s} + \frac{1}{3^s} + \cdots.$$
  graduate:
    context: complex analysis
    text: |-
      The _Riemann zeta function_ $\zeta$ is the function of a [complex number](/dictionary/definitions/complex-number) $s$ that is given by the series

      $$\zeta(s) = \sum_{n = 1}^{\infty} \frac{1}{n^s}$$

      for $\operatorname{Re} s > 1$, and that is extended to every $s \neq 1$ in $\complexes$ by analytic continuation, so that $\zeta$ is [analytic](/dictionary/definitions/analytic) on $\complexes \setdiff \setdef{1}$ and has a simple pole at $s = 1$.
    figure:
      widget: zeta
      caption: |-
        The curve traced by $\zeta(\tfrac{1}{2} + i t)$ in the complex plane as $t$ goes from $0$ to $40$, up to the current $t$ (blue), with $0$ marked (orange) once the curve has passed through it.
        Set $t$.
      alt: "The values of the Riemann zeta function on the line Re s = 1/2, as a curve in the complex plane that starts at zeta(1/2), about −1.46, and loops around, passing through 0 at t ≈ 14.13, 21.02, 25.01, 30.42, 32.94, and 37.59, the first nontrivial zeros. The value of t can be changed."
properties:
  - |-
    (The Euler product.)
    For $s > 1$, the zeta function is a product over the [prime numbers](/dictionary/definitions/prime-number) $p$:

    $$\zeta(s) = \prod_{p \text{ prime}} \frac{1}{1 - p^{-s}}.$$
  - |-
    The series diverges at $s = 1$, where it is the harmonic series, and $\zeta(s) \to \infty$ as $s \to 1$ from above.
  - |-
    Euler found the values of $\zeta$ at the even [positive integers](/dictionary/definitions/natural-numbers-from-one).
    For example, see [the Riemann zeta function at $s = 2$](/dictionary/examples/the-riemann-zeta-function-at-s-eq-2).
  - |-
    The zeta function has zeros at $s = -2, -4, -6, \ldots$, called the trivial zeros, and every other zero, called a nontrivial zero, lies in the strip $0 < \operatorname{Re} s < 1$.
    For the location of the nontrivial zeros, see [the Riemann hypothesis](/dictionary/examples/the-riemann-hypothesis).
  - |-
    (The functional equation.)
    For every $s \neq 0, 1$,

    $$\zeta(s) = 2^s \pi^{s - 1} \sin\left(\frac{\pi s}{2}\right) \Gamma(1 - s) \, \zeta(1 - s).$$
---
The [analytic](/dictionary/definitions/analytic) continuation gives $\zeta(-1) = -1/12$.
This does not mean that $1 + 2 + 3 + \cdots = -1/12$: the series diverges for $s = -1$, and $\zeta(-1)$ is the value of the continuation, not of the series.
