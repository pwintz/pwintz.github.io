---
published: false
title: Covector vs. One-Form vs. Linear Functional
kind: siblings
areas: [linear-algebra, geometry, analysis]
summary: >
  Covectors, one-forms, and linear functionals each turn vectors into numbers linearly, and the three names are often used for one another.
  A [covector](/dictionary/definitions/covector) and a [linear functional](/dictionary/definitions/linear-functional) are the same thing: a [linear map](/dictionary/definitions/linear-map) from a [vector space](/dictionary/definitions/vector-space) to its scalars.
  "Covector" is more common in geometry and physics, and "linear functional" is more common in functional analysis.
  A [one-form](/dictionary/definitions/one-form) assigns a covector to each point of a space, as the [differential](/dictionary/definitions/differential) $\diff{f}$ of a function does.
terms:
  - covector
  - one_form
  - linear_functional
examples:
  - example: the_row_vector_begin_bmatrix_1_2_3_end_bmatrix
    why: >-
      The row vector $\begin{bmatrix} 1 & 2 & 3 \end{bmatrix}$ is a covector, but it is not a one-form, because it does not depend on a point.
      The one-form $\dx + 2 \dy + 3 \dz$ on $\reals^3$ assigns this covector to every point.
  - example: f_to_f_0
    why: >-
      The map $f \mapsto f(0)$ is a covector, but it is usually called a linear functional, because its inputs are functions, which form a vector space with infinite dimension.
  - example: one_form_x_dy_minus_y_dx
    why: >-
      The one-form $x \dy - y \dx$ on $\reals^2$ is not a covector, but its value at each point is a covector, such as $\vect{v} \mapsto v_2$ at the point $(1, 0)$.
  - example: euclidean_norm_on_R2
see_also:
  - vector_vs_covector
---
## Notes

- In linear algebra, some texts call a covector a [one-form](/dictionary/definitions/one-form), because a covector is an [alternating](/dictionary/definitions/alternating-map) [multilinear map](/dictionary/definitions/multilinear-map) of one vector.
  In vector calculus and differential geometry, "one-form" means a field of [covectors](/dictionary/definitions/covector), one at each point.
- A [differential form](/dictionary/definitions/differential-form) of degree $k$ assigns to each point an alternating multilinear map of $k$ vectors, so a one-form is a differential form of degree $1$.
