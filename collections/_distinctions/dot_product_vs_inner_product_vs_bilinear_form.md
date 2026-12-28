---
title: Dot Product vs. Inner Product vs. Bilinear Form
kind: hierarchy
areas: [linear-algebra]
summary: >
  Bilinear forms, inner products, and the dot product are all ways of multiplying two vectors to get a number, from the most general to the most specific.
  The [dot product](/dictionary/definitions/dot-product) is one particular [inner product](/dictionary/definitions/inner-product) on $\reals^n$.
  An inner product is a [bilinear form](/dictionary/definitions/bilinear-form) that is also symmetric and positive definite.
relation: >
  dot products ⊂ inner products ⊂ bilinear forms
terms:
  - dot_product
  - inner_product
  - bilinear_form
examples:
  - example: x_y_to_x_1_y_1_plus_x_2_y_2_on_R2
  - example: x_y_to_2_x_1_y_1_plus_x_2_y_2_on_R2
  - example: x_y_to_x_1_y_1_minus_x_2_y_2_on_R2
see_also:
  - norm_vs_metric_vs_inner_product
---
## Notes

- A [bilinear form](/dictionary/definitions/bilinear-form) $B$ is _symmetric_ if $B(x, y) = B(y, x)$, and _positive definite_ if $B(x, x) > 0$ for every $x \neq 0$.

- On a complex [vector space](/dictionary/definitions/vector-space), an [inner product](/dictionary/definitions/inner-product) is [conjugate symmetric](/dictionary/definitions/conjugate-symmetric) and linear in only one argument (sesquilinear), so it is not a bilinear form.
