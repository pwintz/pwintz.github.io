---
published: false
title: 'The function $f(z) = 1/((z - 1/2)(2 - z))$'
level: undergraduate
description: >-
  A function of a complex variable $z$ with poles at $1/2$ and $2$, analytic on the annulus $1/2 < \abs{z} < 2$, which contains the unit circle.
figure:
  widget: laurent-fourier
  params:
    rho: 1
  alt: "The annulus 1/2 < |z| < 2 between the poles of f, and a circle |z| = ρ in it; beside it, the Fourier coefficients c_n = a_n ρ^n of f on that circle for n from −8 to 8. The radius ρ can be changed."
values:
  laurent_series: '$f(z) = \sum_{n = 0}^{\infty} z^n / (3 \cdot 2^n) + \sum_{n = 1}^{\infty} 4 / (3 \cdot 2^n z^n)$ for $1/2 < \abs{z} < 2$'
  fourier_series: '$f(e^{i \theta}) = \sum_{n = 0}^{\infty} e^{i n \theta} / (3 \cdot 2^n) + \sum_{n = 1}^{\infty} 4 e^{-i n \theta} / (3 \cdot 2^n)$'
why:
  laurent_series: |-
    The Laurent series of $f(z) = 1/((z - 1/2)(2 - z))$ in the annulus $1/2 < \abs{z} < 2$ comes from partial fractions and two geometric series:

    $$f(z) = \frac{2}{3} \left( \frac{1}{z - 1/2} + \frac{1}{2 - z} \right), \qquad \frac{1}{z - 1/2} = \sum_{n = 1}^{\infty} \frac{1}{2^{n - 1} z^n}, \qquad \frac{1}{2 - z} = \sum_{n = 0}^{\infty} \frac{z^n}{2^{n + 1}}.$$

    The first geometric series converges for $\abs{z} > 1/2$, and the second for $\abs{z} < 2$.
    The same function has a different Laurent series about $0$ on the disk $\abs{z} < 1/2$ (its Taylor series) and on $\abs{z} > 2$.
  fourier_series: >-
    The Fourier series of $\theta \mapsto f(e^{i \theta})$, for $f(z) = 1/((z - 1/2)(2 - z))$, comes from substituting $z = e^{i \theta}$ into the Laurent series of $f$, which converges on the unit circle because the circle is in the annulus $1/2 < \abs{z} < 2$.
    Its coefficients decay like $2^{-\abs{n}}$ in both directions, because the unit circle is a factor of $2$ away from each pole.
---
