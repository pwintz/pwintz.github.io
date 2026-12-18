---
published: false
title: Weierstrass Transform
term: Weierstrass transform
applies_to: functions of a real variable
synonyms: [Gauss–Weierstrass transform]
levels:
  undergraduate:
    text: |-
      Consider a function $f : \reals \to \reals$.
      The _Weierstrass transform_ of $f$ is the function $F$ that averages $f$ around each point $x$, weighted by a [bell curve](/dictionary/definitions/normal-distribution) centered at $x$:

      $$F(x) = \frac{1}{\sqrt{4 \pi}} \int_{-\infty}^{\infty} f(y) \, e^{-(x - y)^2 / 4} \dy.$$
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-5, 5]
        y: [-0.2, 1.2]
        curves:
          - { f: "0", to: -1, ends: " )", color: 0, key: 'f' }
          - { f: "1", from: -1, to: 1, ends: "[]", same: true }
          - { f: "0", from: 1, ends: "( ", same: true }
          - { f: "(sign((x + 1)/2)(1 - (1/(1 + 0.3275911 abs((x + 1)/2)))(0.254829592 + (1/(1 + 0.3275911 abs((x + 1)/2)))(-0.284496736 + (1/(1 + 0.3275911 abs((x + 1)/2)))(1.421413741 + (1/(1 + 0.3275911 abs((x + 1)/2)))(-1.453152027 + 1.061405429 (1/(1 + 0.3275911 abs((x + 1)/2))))))) exp(-((x + 1)/2)^2)) - sign((x - 1)/2)(1 - (1/(1 + 0.3275911 abs((x - 1)/2)))(0.254829592 + (1/(1 + 0.3275911 abs((x - 1)/2)))(-0.284496736 + (1/(1 + 0.3275911 abs((x - 1)/2)))(1.421413741 + (1/(1 + 0.3275911 abs((x - 1)/2)))(-1.453152027 + 1.061405429 (1/(1 + 0.3275911 abs((x - 1)/2))))))) exp(-((x - 1)/2)^2)))/2", color: 1, key: 'F' }
      alt: "A function f that is 1 on the interval [−1, 1] and 0 elsewhere, and its Weierstrass transform F, a smooth bump: at each point x, F(x) is the average of f weighted by a bell curve centered at x, so F changes gradually where f jumps."
properties:
  - |-
    The Weierstrass transform of $f$ is the [convolution](/dictionary/definitions/convolution) of $f$ with the density of the [normal distribution](/dictionary/definitions/normal-distribution) with mean $0$ and [variance](/dictionary/definitions/variance) $2$.
  - |-
    If $u(x, t)$ solves the heat equation $u_t = u_{x x}$ with $u(x, 0) = f(x)$, then $F(x) = u(x, 1)$.
  - |-
    The Weierstrass transform of a [polynomial](/dictionary/definitions/polynomial) of [degree](/dictionary/definitions/degree-of-polynomial) $n$ is a polynomial of degree $n$.
  - |-
    The [Fourier transform](/dictionary/definitions/fourier-transform) of $F$ is the Fourier transform of $f$ multiplied by $e^{-\omega^2}$.
---
### Smoothing

The Weierstrass transform smooths $f$: if the integral converges, then $F$ is [analytic](/dictionary/definitions/analytic), even when $f$ has jumps.
Smoothing an image with a Gaussian blur is a two-dimensional Weierstrass transform with an adjustable width.

### Weighting the same average differently

Replacing the [variance](/dictionary/definitions/variance) $2$ by $2t$ gives the heat equation's solution at time $t$, and the family of these [transforms](/dictionary/definitions/transform) describes [heat diffusion](/dictionary/definitions/heat-diffusion) from the initial temperature $f$.
<!-- TODO: Add a verified reference: Weierstrass's 1885 proof of his approximation theorem, "Über die analytische Darstellbarkeit sogenannter willkürlicher Functionen reeller Argumente," which smooths a continuous function with this transform. The name honors Weierstrass, who used this smoothing to prove that every continuous function on a closed interval is a uniform limit of polynomials. -->
