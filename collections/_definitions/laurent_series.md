---
published: false
title: Laurent Series
term: Laurent series
applies_to: functions of a complex variable
levels:
  undergraduate:
    context: complex analysis
    text: |-
      Consider a point $c \in \complexes$, radii $0 \leq r < R \leq \infty$, and a function $f$ that is [analytic](/dictionary/definitions/analytic) on the annulus

      $$A = \setdef{z \in \complexes : r < \abs{z - c} < R}.$$

      The _Laurent series_ of $f$ about $c$ in $A$ is the series

      $$\sum_{n = -\infty}^{\infty} a_n (z - c)^n,$$

      whose coefficients are

      $$a_n = \frac{1}{2 \pi i} \oint_{\gamma} \frac{f(z)}{(z - c)^{n + 1}} \dz,$$

      where $\gamma$ is a [circle](/dictionary/definitions/circle) $\abs{z - c} = \rho$ with $r < \rho < R$, traversed counterclockwise.
    figure:
      widget: laurent-fourier
      params:
        rho: 1
      alt: "The annulus 1/2 < |z| < 2 between the poles 1/2 and 2 of f(z) = 1/((z − 1/2)(2 − z)), and a circle |z| = ρ in it; beside it, the coefficients a_n ρ^n of the Laurent series on that circle, for n from −8 to 8. The radius ρ can be changed."
properties:
  - |-
    The Laurent series of $f$ converges to $f(z)$ at every $z$ in the annulus $A$.
  - |-
    The coefficients $a_n$ are unique: if $\sum_{n = -\infty}^{\infty} b_n (z - c)^n$ converges to $f(z)$ at every $z$ in $A$, then $b_n = a_n$ for every $n$.
  - |-
    If $f$ is [analytic](/dictionary/definitions/analytic) on the whole disk $\abs{z - c} < R$, then $a_n = 0$ for every $n < 0$, and the Laurent series is the [Taylor series](/dictionary/definitions/taylor-series) of $f$ at $c$.
  - |-
    If $r = 0$, then the coefficient $a_{-1}$ is the residue of $f$ at $c$.
  - |-
    On a [circle](/dictionary/definitions/circle) $z = c + \rho e^{i \theta}$ with $r < \rho < R$, the Laurent series is the [Fourier series](/dictionary/definitions/fourier-series) of the function $\theta \mapsto f(c + \rho e^{i \theta})$, whose Fourier coefficients are $a_n \rho^n$.
---
### One function, several Laurent series

A function can have different Laurent series about the same point in different annuli.
For example, $f(z) = 1/(z (1 - z))$ is [analytic](/dictionary/definitions/analytic) on $0 < \abs{z} < 1$ and on $\abs{z} > 1$, and

$$\frac{1}{z (1 - z)} = \frac{1}{z} + 1 + z + z^2 + \cdots \quad \text{for } 0 < \abs{z} < 1,$$

$$\frac{1}{z (1 - z)} = -\frac{1}{z^2} - \frac{1}{z^3} - \frac{1}{z^4} - \cdots \quad \text{for } \abs{z} > 1.$$

### The principal part

The terms with $n < 0$ are called the _principal part_ of the Laurent series.
When $r = 0$, the principal part tells what kind of singularity $f$ has at $c$: a removable singularity if every $a_n$ with $n < 0$ is $0$, a [pole](/dictionary/definitions/pole) of order $m$ if $a_{-m} \neq 0$ and $a_n = 0$ for every $n < -m$, and an essential singularity if infinitely many $a_n$ with $n < 0$ are nonzero.

Laurent series are named after Pierre Alphonse Laurent, who [announced them to the French Academy of Sciences in 1843](https://archive.org/details/comptesrendusheb17acad/page/n357/mode/1up).
