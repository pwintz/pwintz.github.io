---
published: false
title: 'The inequalities $1 - x^2 - y^2 \geq 0$ and $x + y - 2 \geq 0$'
level: undergraduate
description: >-
  The first inequality is true at the points of the closed unit disk.
  The second inequality is true at the points on or above the line $x + y = 2$.
values:
  solution_set: '$\emptyset$'
  positivstellensatz: 'The certificate $s_0 = (x - 1)^2 + (y - 1)^2$, $s_1 = 1$, and $s_2 = 2$'
why:
  solution_set: >-
    The distance from $(0, 0)$ to the line $x + y = 2$ is $\sqrt{2}$, which is greater than $1$, so no point of the closed unit disk is on or above the line.
  positivstellensatz: >-
    For $f_1 = 1 - x^2 - y^2$ and $f_2 = x + y - 2$, the sum $s_0 + s_1 f_1 + s_2 f_2$ equals $-1$ for all real numbers $x$ and $y$.
    If a point satisfied the inequalities $f_1 \geq 0$ and $f_2 \geq 0$, then the sum would be nonnegative at that point, so the sum could not equal $-1$.
---
### The certificate

For all real numbers $x$ and $y$,

$$(x - 1)^2 + (y - 1)^2 + (1 - x^2 - y^2) + 2 (x + y - 2) = -1.$$

The numbers that multiply $1 - x^2 - y^2$ and $x + y - 2$ are sums of squares, because $1 = 1^2$ and $2 = (\sqrt{2})^2$.

### Moving the line

Replace $x + y - 2 \geq 0$ with $x + y - c \geq 0$ for a real number $c$.
For all real numbers $x$ and $y$,

$$\Bigl(x - \frac{c}{2}\Bigr)^2 + \Bigl(y - \frac{c}{2}\Bigr)^2 + (1 - x^2 - y^2) + c (x + y - c) = 1 - \frac{c^2}{2}.$$

If $c > \sqrt{2}$, then the right side is negative, so dividing the equation by $c^2/2 - 1$ gives a certificate that the inequalities have no solution.

If $c \leq \sqrt{2}$, then the point $(1/\sqrt{2}, 1/\sqrt{2})$ satisfies the inequalities, so there is no certificate.
