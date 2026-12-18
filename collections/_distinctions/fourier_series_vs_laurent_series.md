---
published: false
title: Fourier Series vs. Laurent Series
kind: siblings
areas: [analysis]
summary: >
  A [Fourier series](/dictionary/definitions/fourier-series) $\sum_n c_n e^{i n \theta}$ and a [Laurent series](/dictionary/definitions/laurent-series) $\sum_n a_n z^n$ both sum over every [integer](/dictionary/definitions/integer) $n$, negative ones included.
  A Fourier series represents a [periodic](/dictionary/definitions/periodic) function of a real [variable](/dictionary/definitions/variable) $\theta$, which needs only to be integrable, so its coefficients can decay slowly.
  A Laurent series represents an [analytic](/dictionary/definitions/analytic) function of a complex variable $z$ on an annulus; on each [circle](/dictionary/definitions/circle) $z = \rho e^{i \theta}$ in the annulus, the Laurent series becomes a Fourier series in $\theta$ with the coefficients $c_n = a_n \rho^n$, which decay exponentially.
figure:
  widget: laurent-fourier
  params:
    rho: 1
  alt: "The annulus 1/2 < |z| < 2 between the poles 1/2 and 2 of f(z) = 1/((z − 1/2)(2 − z)), and a circle |z| = ρ in it; beside it, the Fourier coefficients c_n = a_n ρ^n of f on that circle for n from −8 to 8. As the circle nears the pole 2, the coefficients with positive n decay more slowly, and as it nears the pole 1/2, those with negative n do. The radius ρ can be changed."
terms:
  - fourier_series
  - laurent_series
examples_note: >-
  Each cell is the Fourier series of the function on the unit circle, $\theta \mapsto f(e^{i \theta})$, or the Laurent series of the function about $0$.
examples:
  - example: f_z_eq_z_plus_1_over_z
  - example: f_z_eq_e_1_over_z
  - example: f_z_eq_1_over_z_minus_one_half_times_2_minus_z
  - example: the_square_wave_f_t_eq_sgn_sin_t
    why: >-
      The square wave has a Fourier series but is not the restriction of an analytic function on an annulus, because its Fourier coefficients decay only like $1/n$, but the Fourier coefficients $a_n \rho^n$ of an analytic function on a circle inside its annulus decay exponentially.
see_also:
  - fourier_transform_vs_fourier_series
---
### Substituting $z = e^{i \theta}$

On the unit [circle](/dictionary/definitions/circle), $z^n = e^{i n \theta}$, so the [Laurent series](/dictionary/definitions/laurent-series) $\sum_n a_n z^n$ of a function $f$ that is [analytic](/dictionary/definitions/analytic) on an annulus containing the unit circle is the [Fourier series](/dictionary/definitions/fourier-series) of $\theta \mapsto f(e^{i \theta})$, with $c_n = a_n$.
The formulas for the coefficients agree, too: on the circle $z = e^{i \theta}$, $\dz = i e^{i \theta} \diff{\theta}$, and

$$a_n = \frac{1}{2 \pi i} \oint_{\abs{z} = 1} \frac{f(z)}{z^{n + 1}} \dz = \frac{1}{2 \pi} \int_0^{2 \pi} f(e^{i \theta}) \, e^{-i n \theta} \diff{\theta} = c_n.$$

### Going the other way

A [periodic](/dictionary/definitions/periodic) function $g(\theta)$ extends to an analytic function on an annulus around the unit circle exactly when its Fourier coefficients decay exponentially, that is, when $\abs{c_n} \leq M r^{\abs{n}}$ for some $M$ and some $r < 1$.
Then $f(z) = \sum_n c_n z^n$ is analytic on the annulus $r < \abs{z} < 1/r$, and $f(e^{i \theta}) = g(\theta)$.
A function with a corner or a jump, such as the square [wave](/dictionary/definitions/wave), has coefficients that decay too slowly, so it is not the [restriction](/dictionary/definitions/restriction-of-function) of an analytic function.
