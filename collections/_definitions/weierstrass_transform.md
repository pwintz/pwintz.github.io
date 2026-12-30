---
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
      widget: integral-transform
      params:
        transform: weierstrass
        fn: blocks
      alt: "Three plots, one above the other. The first shows a function f(y) split into three parts, A, B, and C. The second shows f(y) times the bell curve centered at a chosen value of x, with the area under each part up to the upper limit b. The third shows the Weierstrass transform F(x) as a stack of three layers, one for each part of f: at the chosen x, the thickness of each layer is the area under that part in the second plot. The value of x and the limit b can be changed, and b can sweep from left to right to add up the area. The function f can be chosen from several, including three blocks whose heights and edges can be changed. A box gives the integral up to b and its value."
properties:
  - |-
    The Weierstrass transform of $f$ is the [convolution](/dictionary/definitions/convolution) of $f$ with the density of the [normal distribution](/dictionary/definitions/normal-distribution) with mean $0$ and [variance](/dictionary/definitions/variance) $2$.
  - |-
    If $u(x, t)$ solves the heat equation $u_t = u_{x x}$ with $u(x, 0) = f(x)$, then $F(x) = u(x, 1)$.
  - |-
    The Weierstrass transform of a [polynomial](/dictionary/definitions/polynomial) of [degree](/dictionary/definitions/degree-of-polynomial) $n$ is also a polynomial of degree $n$.
  - |-
    The [Fourier transform](/dictionary/definitions/fourier-transform) of $F$ is the Fourier transform of $f$ multiplied by $e^{-\omega^2}$.
---
### Smoothing

The Weierstrass transform smooths $f$: if the integral converges, then $F$ is [analytic](/dictionary/definitions/analytic), even when $f$ has jumps.
Smoothing an image with a Gaussian blur is a two-dimensional Weierstrass transform with an adjustable width.

### Weighting the same average differently

In the definition of $F(x)$, the weight of each value $f(y)$ is

$$\frac{1}{\sqrt{4 \pi}} \, e^{-(x - y)^2 / 4},$$

which is the density at $y$ of the [normal distribution](/dictionary/definitions/normal-distribution) with mean $x$ and [variance](/dictionary/definitions/variance) $2$.
If the variance is $2t$ instead, for a time $t > 0$, then the weight is

$$\frac{1}{\sqrt{4 \pi t}} \, e^{-(x - y)^2 / (4t)},$$

and the [weighted average](/dictionary/definitions/weighted-average) of $f$ is the heat equation's solution at time $t$.
The family of these [transforms](/dictionary/definitions/transform) describes [heat diffusion](/dictionary/definitions/heat-diffusion) from the initial temperature $f$.
<!-- TODO: Add a verified reference: Weierstrass's 1885 proof of his approximation theorem, "Über die analytische Darstellbarkeit sogenannter willkürlicher Functionen reeller Argumente," which smooths a continuous function with this transform. The name honors Weierstrass, who used this smoothing to prove that every continuous function on a closed interval is a uniform limit of polynomials. -->
