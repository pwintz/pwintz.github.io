---
title: Types of Norms
kind: siblings
areas: [linear-algebra]
summary: >
  A [norm](/dictionary/definitions/norm) measures the size of a vector, and $\reals^n$ has several common norms that measure size in different ways.
  The [1-norm](/dictionary/definitions/one-norm) adds the sizes of the entries, the [Euclidean norm](/dictionary/definitions/euclidean-norm) is the straight-line length, and the [infinity norm](/dictionary/definitions/infinity-norm) takes the largest entry.
  Each is a norm, so each satisfies the triangle inequality, and for every vector, $\norm{x}_1 \geq \norm{x}_2 \geq \norm{x}_{\infty}$.
figure:
  widget: distances
  params:
    of: norm
    show: [taxicab, euclidean, chebyshev]
    x: [3, 4]
    leg_labels: false
  caption: |-
    The 1-norm, the Euclidean norm, and the infinity norm of $x$. Drag $x$.
figures:
  unit_balls:
    widget: distances
    params:
      of: norm
      show: [taxicab, euclidean, chebyshev]
      unit_balls: only
    caption: |-
      The vectors $x$ with $\norm{x}_1 = 1$, $\norm{x}_2 = 1$, and $\norm{x}_{\infty} = 1$.
terms:
  - one_norm
  - euclidean_norm
  - infinity_norm
examples_note: >-
  Each cell is the norm of the vector in that row.
examples:
  - example: vector_3_minus_4
  - example: vector_1_1
  - example: vector_5_0
    why: >-
      All three norms of $(5, 0)$ equal $5$, because the vector lies along an axis: the norms differ only for vectors that point between the axes.
see_also:
  - types_of_distances
  - types_of_inner_products
  - norm_vs_metric_vs_inner_product
  - sphere_vs_ball
---
## Notes

- The unit "[circles](/dictionary/definitions/circle)" $\setdef{x \in \reals^2 \suchthat \norm{x} = 1}$ of the three [norms](/dictionary/definitions/norm) are a diamond ([1-norm](/dictionary/definitions/one-norm)), a circle (Euclidean), and a square ([infinity norm](/dictionary/definitions/infinity-norm)).

  {% include dictionary-figure.html name="unit_balls" %}

- All three are special cases of the $p$-norm $\norm{x}_p = (\abs{x_1}^p + \dots + \abs{x_n}^p)^{1/p}$, with $p = 1$, $2$, and $\infty$.
- On $\reals^n$, all norms are equivalent: each is within a constant factor of the others, so they agree on which sequences converge.
- A norm is defined only on a [vector space](/dictionary/definitions/vector-space), such as $\reals^n$ or a space of functions, because the definition uses scaling, $\norm{c x} = \abs{c} \norm{x}$.
  On a set without vector operations, such as a [sphere](/dictionary/definitions/sphere), use a [metric](/dictionary/definitions/metric) instead.
