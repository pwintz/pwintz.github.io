---
published: false
title: 'The Motzkin polynomial $M(x, y) = x^4 y^2 + x^2 y^4 - 3 x^2 y^2 + 1$'
level: undergraduate
is_not: [sum_of_squares_polynomial]
why:
  sum_of_squares_polynomial: >-
    $M$ is not a sum of squares, even though $M(x, y) \geq 0$ for all real numbers $x$ and $y$.
    If $M$ were a sum of squares, then the coefficient of $x^2 y^2$ would be the sum of the squares of the coefficients of $x y$ in the squared polynomials, which is nonnegative, but the coefficient of $x^2 y^2$ in $M$ is $-3$.
---
### Why $M$ is nonnegative

The [arithmetic mean](/dictionary/definitions/arithmetic-mean) of nonnegative numbers is greater than or equal to their [geometric mean](/dictionary/definitions/geometric-mean).
For the three numbers $x^4 y^2$, $x^2 y^4$, and $1$, this inequality is

$$\frac{x^4 y^2 + x^2 y^4 + 1}{3} \geq \sqrt[3]{(x^4 y^2)(x^2 y^4)(1)} = x^2 y^2.$$

Therefore, $M(x, y) \geq 0$ for all real numbers $x$ and $y$.
The two sides are equal at the four points $(1, 1)$, $(1, -1)$, $(-1, 1)$, and $(-1, -1)$, where $M$ is $0$.

### Why $M$ is not a sum of squares

Suppose that $M = q_1^2 + \dots + q_m^2$ for some polynomials $q_1, \dots, q_m$ with real coefficients.

1. The [degree](/dictionary/definitions/degree-of-polynomial) of $M$ is $6$, so the degree of each $q_i$ is at most $3$, because the terms of highest degree in a sum of squares do not cancel.
2. If $y = 0$, then $q_1(x, 0)^2 + \dots + q_m(x, 0)^2 = M(x, 0) = 1$, so each polynomial $q_i(x, 0)$ is constant.
   Therefore, $q_i$ has no terms with $x$, $x^2$, or $x^3$ alone.
3. In the same way, $M(0, y) = 1$, so $q_i$ has no terms with $y$, $y^2$, or $y^3$ alone.
4. The remaining products of $x$ and $y$ of degree at most $3$ are $x y$, $x^2 y$, and $x y^2$, so there are real numbers $a_i$, $b_i$, $c_i$, and $d_i$ such that

   $$q_i(x, y) = a_i + b_i x y + c_i x^2 y + d_i x y^2.$$

5. The only product of two of these terms that is a constant multiple of $x^2 y^2$ is $(b_i x y)^2$, so the coefficient of $x^2 y^2$ in $M$ is $b_1^2 + \dots + b_m^2$.

This sum is nonnegative, but the coefficient of $x^2 y^2$ in $M$ is $-3$.
Therefore, there are no such polynomials $q_1, \dots, q_m$.

### Proving that $M$ is nonnegative with a sum of squares

As shown in [Parrilo's thesis (2004)](https://doi.org/10.7907/2K6Y-CH43), the product of $M$ and the positive polynomial $x^2 + y^2 + 1$ is a sum of squares:

$$\begin{aligned} (x^2 + y^2 + 1) M(x, y) = {} & (x^2 y - y)^2 + (x y^2 - x)^2 + (x^2 y^2 - 1)^2 \\ & + \tfrac{1}{4} (x y^3 - x^3 y)^2 + \tfrac{3}{4} (x y^3 + x^3 y - 2 x y)^2. \end{aligned}$$

This equation is another proof that $M(x, y) \geq 0$ for all real numbers $x$ and $y$.
