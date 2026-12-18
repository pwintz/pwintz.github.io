---
published: false
title: Gamma Function vs. Factorial
kind: siblings
areas: [analysis, numbers]
summary: >
  The [factorial](/dictionary/definitions/factorial) $n! = 1 \cdot 2 \cdots n$ is defined only for [nonnegative integers](/dictionary/definitions/natural-numbers-from-zero) $n$.
  The [gamma function](/dictionary/definitions/gamma-function) $\Gamma$ is defined by an integral for every [real number](/dictionary/definitions/real-number) $x > 0$ (and extends to all [complex numbers](/dictionary/definitions/complex-number) except $0, -1, -2, \dots$), and it fills in the factorials with a smooth curve, shifted by one: $\Gamma(n + 1) = n!$.
figure:
  widget: gamma-function
  params:
    x: 3.5
  alt: "The graph of the gamma function, which passes through the factorials 0!, 1!, 2!, 3!, and 4! at x = 1, 2, 3, 4, and 5, and has vertical asymptotes at 0, −1, −2, −3, and −4. A movable point x shows Γ(x) and Γ(x + 1) = x Γ(x)."
terms:
  - factorial
  - gamma_function
examples_note: >-
  Each cell is the factorial or the gamma function at the number in that row.
examples:
  - example: five
    why: >-
      At $5$, the factorial is $5! = 120$ but the gamma function is $\Gamma(5) = 4! = 24$, because the gamma function is shifted by one: $\Gamma(n) = (n - 1)!$.
  - example: zero
  - example: one_half
  - example: minus_one_half
see_also:
  - permutation_vs_combination
---
### The shift by one

The [gamma function](/dictionary/definitions/gamma-function) satisfies $\Gamma(n) = (n - 1)!$, not $\Gamma(n) = n!$.
The two rules that build the [factorials](/dictionary/definitions/factorial) have the same shape, $n! = n \cdot (n - 1)!$ and $\Gamma(x + 1) = x \, \Gamma(x)$, but the gamma function starts with $\Gamma(1) = 1 = 0!$.

### Why the gamma function, and not another curve

Many smooth curves pass through the points $(n + 1, n!)$.
The gamma function is the only one that satisfies $\Gamma(x + 1) = x \, \Gamma(x)$ for every $x > 0$ and whose logarithm is [convex](/dictionary/definitions/convex-function) (the Bohr–Mollerup theorem).

### Factorials of other numbers

Writing $x!$ for a number $x$ that is not a nonnegative [integer](/dictionary/definitions/integer), such as $(1/2)! = \Gamma(3/2) = \sqrt{\pi}/2$, means $\Gamma(x + 1)$.
