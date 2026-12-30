---
published: false
title: '$x^2 + 1 = 0$ for real $x$'
level: high-school
is: [polynomial_equation]
values:
  solution_set: '$\emptyset$'
  affine_variety: '$\emptyset$'
  positivstellensatz: 'The certificate $x^2 - (x^2 + 1) = -1$'
why:
  polynomial_equation: >-
    $x^2 + 1 = 0$ is a polynomial equation, because it says that the polynomial $x^2 + 1$ equals $0$.
  solution_set: >-
    For every real number $x$, $x^2 \geq 0$, so $x^2 + 1 \geq 1$.
  affine_variety: >-
    No real number satisfies $x^2 + 1 = 0$.
    In contrast, $x^2 + 1 = 0$ defines the affine variety $\setdef{i, -i}$ over the complex numbers.
  positivstellensatz: >-
    If $x^2 + 1 = 0$, then $-(x^2 + 1) \geq 0$.
    The equation $x^2 - (x^2 + 1) = -1$ has the form $s_0 + s_1 f_1 = -1$ for $f_1 = -(x^2 + 1)$ and the sums of squares $s_0 = x^2$ and $s_1 = 1^2$, so no real number $x$ satisfies $f_1(x) \geq 0$.
---
### Real and complex solutions

Hilbert's Nullstellensatz says that a polynomial equation $h(x) = 0$ has no [complex](/dictionary/definitions/complex-number) solution if and only if there is a polynomial $p$ such that $p(x) h(x) = 1$ for every $x$.
There is no such polynomial $p$ for $h(x) = x^2 + 1$, because the equation $x^2 + 1 = 0$ has the complex solutions $i$ and $-i$.

Therefore, the Nullstellensatz does not show that the equation has no [real](/dictionary/definitions/real-number) solution.
The [Positivstellensatz](/dictionary/definitions/positivstellensatz) does, because its certificates also use sums of squares, such as $x^2$, which is nonnegative for every real number $x$ but is $-1$ for $x = i$.
