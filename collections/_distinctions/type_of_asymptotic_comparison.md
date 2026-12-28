---
published: false
title: Types of Asymptotic Comparison
kind: family
areas: [analysis, computing]
summary: >
  To compare how fast two functions grow, mathematicians and computer scientists use several notations.
  [Big O](/dictionary/definitions/big-o) is an upper bound up to a constant factor, and [big Omega](/dictionary/definitions/big-omega) is a lower bound.
  [Big Theta](/dictionary/definitions/big-theta) is both.
  [Little o](/dictionary/definitions/little-o) means "negligible in comparison," and asymptotic equivalence means "the ratio tends to $1$," which is stronger than big Theta.
terms:
  - big_O
  - big_Omega
  - big_Theta
  - little_o
  - asymptotically_equivalent
examples_note: >-
  In each row, $f$ is compared with $g$ as $x \to \infty$.
  Is $f$ ___ of $g$?
examples:
  - example: x_compared_with_x_squared_as_x_to_infinity
  - example: 2x_squared_plus_x_compared_with_x_squared_as_x_to_infinity
  - example: x_squared_plus_x_compared_with_x_squared_as_x_to_infinity
  - example: x_sin_x_compared_with_x_as_x_to_infinity
see_also:
  - types_of_sequence_limits
---
## Notes

- The point at which the comparison is made matters.
  As $h \to 0$, $\sin h = h + O(h^3)$ and $h^2 = o(h)$; as $x \to \infty$, $x = o(x^2)$.
- The "$=$" in $f = O(g)$ is an abuse of notation.
  $O(g)$ is really a set of functions, and $f = O(g)$ means $f \in O(g)$.
  In particular, $O(g) = f$ is not written.
- In the Hardy–Littlewood sense used in number theory, $x \sin x = \Omega(x)$, because $\abs{x \sin x} \geq \frac{1}{2} x$ for arbitrarily large $x$.
  In Knuth's sense, used in computer science, it is not.
