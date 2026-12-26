---
title: '$f(x) = x^2$ on $\reals$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    curves:
      - {"f": "x^2", "label": "f"}
  caption: |-
    The graph of $f(x) = x^2$.
  alt: "The graph of y = x squared, a parabola with its minimum at the origin."
description: >-
  The squaring function, as a function $f : \reals \to \reals$.
is: [
  continuously_differentiable,
  continuous,
  sequentially_continuous,
  function,
  relation,
  even_function,
  positive_definite_function,
  convex_function,
  pseudoconvex_function,
  quasiconvex_function,
  locally_Lipschitz_continuous,
  locally_absolutely_continuous,
  closed_map
]
is_not: [
  Lipschitz_continuous,
  uniformly_continuous,
  absolutely_continuous,
  class_K,
  operator,
  functional,
  transform,
  class_K_infinity,
  graph_of_function,
  curve,
  open_map,
  monotonic_function
]
values:
  domain: '$\reals$'
  codomain: '$\reals$'
  image: '$f([-1, 2]) = [0, 4]$'
  preimage: '$f\invs(\setdef{4}) = \setdef{-2, 2}$ and $f\invs(\setdef{-1}) = \emptyset$'
  range_image: '$f(\reals) = [0, \infty)$'
  range_codomain: '$\reals$'
  fixed_point: '$0$ and $1$'
why:
  even_function: >-
    The function $f(x) = x^2$ on $\reals$ is even, because $(-x)^2 = x^2$ for every real number $x$.
  convex_function: >-
    The function $x \mapsto x^2$ is convex, because its second derivative is $2 \geq 0$.
  pseudoconvex_function: >-
    The function $x \mapsto x^2$ is pseudoconvex, because it is convex and differentiable.
  quasiconvex_function: >-
    The function $x \mapsto x^2$ is quasiconvex, because each sublevel set $\setdef{x \suchthat x^2 \leq c}$ is the interval $[-\sqrt{c}, \sqrt{c}]$ if $c \geq 0$ and is empty if $c < 0$.
  domain: >-
    The domain of $f(x) = x^2$ on $\reals$ is $\reals$, because $f$ is declared as a function $\reals \to \reals$.
  codomain: >-
    The codomain of $f(x) = x^2$ on $\reals$ is $\reals$, because $f$ is declared as a function $\reals \to \reals$.
  image: >-
    The squares of the numbers in $[-1, 2]$ are exactly the numbers in $[0, 4]$: the smallest is $0^2 = 0$, and the largest is $2^2 = 4$.
  range_image: >-
    The range of $f$ is $[0, \infty)$, because squares of real numbers are exactly the nonnegative numbers.
  range_codomain: >-
    The range of $f(x) = x^2$ on $\reals$, in the sense of the codomain, is $\reals$, because $\reals$ is the set where the outputs of $f$ are allowed to land.
  preimage: >-
    The preimage of $\setdef{4}$ under $f(x) = x^2$ is $\setdef{-2, 2}$, because $(-2)^2 = 2^2 = 4$, and the preimage exists even though $f$ has no inverse.
    The preimage of $\setdef{-1}$ is empty, because no real number squares to $-1$.
  uniformly_continuous: >-
    $f(x) = x^2$ is not uniformly continuous on $\reals$, because its graph gets steeper and steeper, so no single closeness of inputs works everywhere.
  continuously_differentiable: >-
    $x \mapsto x^2$ on $\reals$ is continuously differentiable because its derivative $2x$ is continuous.
  Lipschitz_continuous: >-
    $x \mapsto x^2$ on $\reals$ is not Lipschitz continuous, because its slope $2x$ is unbounded on $\reals$.
  locally_Lipschitz_continuous: >-
    $x \mapsto x^2$ on $\reals$ is locally Lipschitz continuous, because on each interval $[-R, R]$ its slope $2x$ is bounded by $2R$.
  absolutely_continuous: >-
    The function $f(x) = x^2$ on $\reals$ is not absolutely continuous, because every absolutely continuous function is uniformly continuous, but $f$ is not uniformly continuous.
  locally_absolutely_continuous: >-
    The function $f(x) = x^2$ on $\reals$ is locally absolutely continuous, because every closed bounded interval is contained in an interval $[-R, R]$, on which the function is Lipschitz continuous with constant $2R$, and every Lipschitz continuous function is absolutely continuous.
  continuous: >-
    The function $f(x) = x^2$ on $\reals$ is continuous, because $x^2$ is a polynomial, and every polynomial is continuous.
  relation: >-
    $f(x) = x^2$ is a relation between $\reals$ and $\reals$: it relates each $x$ to $x^2$, and its graph $\setdef{(x, x^2) \suchthat x \in \reals}$ is a subset of $\reals \times \reals$.
  function: >-
    $f(x) = x^2$ is a function, because it assigns to each real number $x$ exactly one real number $x^2$.
  positive_definite_function: >-
    $x \mapsto x^2$ on $\reals$ is positive definite because it is positive away from $0$ and zero at $0$. 

  class_K: >-
    $x \mapsto x^2$ on $\reals$ is not of class $\mathcal{K}$, because a class-$\mathcal{K}$ function is strictly increasing, but $x^2$ decreases on $(-\infty, 0]$.
  sequentially_continuous: >-
    $x \mapsto x^2$ on $\reals$ is sequentially continuous, because if $x_n \to x$, then $x_n^2 \to x^2$, since the limit of a product is the product of the limits.
  functional: >-
    $f(x) = x^2$ on $\reals$ is not a functional, because its inputs are numbers, not elements of a space of functions.
  operator: >-
    $f(x) = x^2$ on $\reals$ is not an operator, because its inputs are numbers, not elements of a space of functions.
  transform: >-
    $f(x) = x^2$ on $\reals$ is not a transform, because its inputs are numbers, not elements of a space of functions.
  class_K_infinity: >-
    $x \mapsto x^2$ on $\reals$ is not of class $\mathcal{K}_{\infty}$, because a class-$\mathcal{K}_{\infty}$ function is strictly increasing, but $x^2$ decreases on $(-\infty, 0]$.
    The restriction $r \mapsto r^2$ to $[0, \infty)$ is of class $\mathcal{K}_{\infty}$.
  graph_of_function: >-
    The function $f(x) = x^2$ on $\reals$ is not a graph, because $f$ is a rule that assigns outputs to inputs, not a set of points; the graph of $f$ is the set $\setdef{(x, x^2) \suchthat x \in \reals}$.
  curve: >-
    The function $f(x) = x^2$ on $\reals$ is not a curve, because $f$ is a rule that assigns outputs to inputs, not a set of points.
  fixed_point: >-
    The fixed points of $f(x) = x^2$ on $\reals$ are $0$ and $1$, because $0$ and $1$ are the solutions of $x^2 = x$.
  closed_map: >-
    The function $f(x) = x^2$ on $\reals$ is a closed map, because $f$ maps closed sets to closed sets: if outputs $x_n^2$ converge, then the inputs $x_n$ are bounded, so a subsequence of the inputs converges to a point of the closed set, whose output is the limit.
  open_map: >-
    The function $f(x) = x^2$ on $\reals$ is not an open map, because the image of the open interval $(-1, 1)$ is $[0, 1)$, which is not open.
  monotonic_function: >-
    The function $f(x) = x^2$ on $\reals$ is not monotonic, because it decreases from $f(-1) = 1$ to $f(0) = 0$ and then increases to $f(1) = 1$.
lean_file: Examples/XSquaredOnReals
lean:
  continuous:
    - name: square_is_continuous
      text: |-
        The function $f$ is `fun x : ℝ ↦ x ^ 2`, from $\reals$ to $\reals$.
        The theorem says that $f$ is continuous in the sense of Mathlib's `Continuous`, the graduate definition.
        By the theorems on the [continuous](/dictionary/definitions/continuous#lean) page, the high school and undergraduate definitions give the same verdict.
---
