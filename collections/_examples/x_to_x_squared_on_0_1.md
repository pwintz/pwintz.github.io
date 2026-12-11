---
title: '$x \mapsto x^2$ on $[0, 1]$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-0.5, 1.5]
    y: [-0.3, 1.3]
    curves:
      - {"f": "x^2", "from": 0, "to": 1, "ends": "[]"}
  caption: |-
    The graph of $x \mapsto x^2$ on $[0, 1]$.
  alt: "The graph of y = x squared on the interval from 0 to 1, from (0, 0) to (1, 1), including both endpoints."
is_not: [improper_integral]
values:
  riemann_integral: '$\int_0^1 x^2 \dx = \frac{1}{3}$'
  lebesgue_integral: '$\frac{1}{3}$'
is: [
  locally_Lipschitz_continuous,
  Lipschitz_continuous,
  continuously_differentiable,
  absolutely_continuous,
  continuous,
  uniformly_continuous
]
why:
  riemann_integral: >-
    The Riemann integral of $x^2$ on $[0, 1]$ is $1/3$, because $x^3/3$ is an antiderivative.
  lebesgue_integral: >-
    The Lebesgue integral of $x^2$ on $[0, 1]$ equals its Riemann integral, as for every Riemann integrable function.
  continuously_differentiable: >-
    $x \mapsto x^2$ on $[0, 1]$ is continuously differentiable because its derivative $2x$ is continuous.
  Lipschitz_continuous: >-
    $x \mapsto x^2$ on $[0, 1]$ is Lipschitz continuous because that derivative is at most $2$ on $[0, 1]$.
  continuous: >-
    The function $x \mapsto x^2$ on $[0, 1]$ is continuous, because $x^2$ is a polynomial, and every polynomial is continuous.
  absolutely_continuous: >-
    $x \mapsto x^2$ on $[0, 1]$ is absolutely continuous, because it is Lipschitz continuous.
  uniformly_continuous: >-
    $x \mapsto x^2$ on $[0, 1]$ is uniformly continuous because every continuous function on a compact set is uniformly continuous.
  locally_Lipschitz_continuous: >-
    $x \mapsto x^2$ on $[0, 1]$ is locally Lipschitz continuous, because the function is Lipschitz continuous on all of $[0, 1]$ with constant $2$.
  improper_integral: >-
    The integral of $x \mapsto x^2$ on $[0, 1]$ is not an improper integral, because the interval $[0, 1]$ is bounded and $x^2$ is bounded on it, so the integral needs no limit of integrals.
---
