---
published: false
title: Gamma Function
term: gamma function
applies_to: functions
synonyms: ['$\Gamma$']
levels:
  undergraduate:
    text: |-
      The _gamma function_ is the function $\Gamma : (0, \infty) \to \reals$ defined by the [improper integral](/dictionary/definitions/improper-integral)

      $$\Gamma(x) = \int_0^{\infty} t^{x - 1} e^{-t} \dt.$$
    figure:
      widget: gamma-function
      params:
        x: 3.5
      alt: "The graph of the gamma function, which passes through the factorials 0!, 1!, 2!, 3!, and 4! at x = 1, 2, 3, 4, and 5, and has vertical asymptotes at 0, −1, −2, −3, and −4. A movable point x shows Γ(x) and Γ(x + 1) = x Γ(x)."
  graduate:
    context: complex analysis
    text: |-
      The _gamma function_ is the meromorphic function $\Gamma$ on $\complexes$ that is given by

      $$\Gamma(z) = \int_0^{\infty} t^{z - 1} e^{-t} \dt$$

      for every $z$ such that $\operatorname{Re}(z) > 0$, and that is extended to the rest of $\complexes$ by [analytic](/dictionary/definitions/analytic) continuation.
      The function $\Gamma$ has simple [poles](/dictionary/definitions/pole) at $0, -1, -2, \dots$ and no other singularities.
properties:
  - |-
    For every $x$ in the domain of $\Gamma$,

    $$\Gamma(x + 1) = x \, \Gamma(x).$$
  - |-
    For every nonnegative [integer](/dictionary/definitions/integer) $n$,

    $$\Gamma(n + 1) = n!.$$
  - |-
    The value of $\Gamma$ at $1/2$ is

    $$\Gamma\left( \frac{1}{2} \right) = \sqrt{\pi}.$$
  - |-
    Euler's reflection formula: for every $z$ that is not an [integer](/dictionary/definitions/integer),

    $$\Gamma(z) \, \Gamma(1 - z) = \frac{\pi}{\sin(\pi z)}.$$
  - |-
    The gamma function has no zeros.
  - |-
    The Bohr–Mollerup theorem: the gamma function is the only function $f : (0, \infty) \to (0, \infty)$ such that $f(1) = 1$, $f(x + 1) = x f(x)$ for every $x > 0$, and $\ln f$ is [convex](/dictionary/definitions/convex-function).
---
### The shift by one

The gamma function matches the [factorial](/dictionary/definitions/factorial) shifted by one: $\Gamma(n) = (n - 1)!$.
The shift comes from the integral, since $\Gamma(n + 1) = \int_0^{\infty} t^{n} e^{-t} \dt = n!$.
Gauss used the _pi function_ $\Pi(x) = \Gamma(x + 1)$, which has no shift, so that $\Pi(n) = n!$, in [his paper on hypergeometric series (1812)](https://archive.org/details/bub_gb_OuYGAAAAYAAJ/page/n133/mode/1up).
The notation $\Gamma$ and its shift are due to Legendre, who used them in [_Exercices de calcul intégral_ (1811)](https://archive.org/details/exercicescalculi01legerich/page/n282/mode/1up).
Some books write $x!$ for $\Gamma(x + 1)$ when $x$ is not an [integer](/dictionary/definitions/integer).

### Values at half-integers

Combining $\Gamma(1/2) = \sqrt{\pi}$ with $\Gamma(x + 1) = x \Gamma(x)$ gives the values at half-integers, such as $\Gamma(3/2) = \sqrt{\pi}/2$ and $\Gamma(-1/2) = -2 \sqrt{\pi}$.
For every nonnegative integer $n$,

$$\Gamma\left( n + \frac{1}{2} \right) = \frac{(2n)! \, \sqrt{\pi}}{n! \, 4^n}.$$
