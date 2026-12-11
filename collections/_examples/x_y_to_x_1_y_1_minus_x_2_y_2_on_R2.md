---
title: '$(x, y) \mapsto x_1 y_1 - x_2 y_2$ on $\reals^2$'
level: undergraduate
is: [bilinear_form]
is_not: [
  inner_product,
  dot_product
]
why:
  bilinear_form: >-
    The function $(x, y) \mapsto x_1 y_1 - x_2 y_2$ on $\reals^2$ is a bilinear form, because, with $y$ fixed, the function is linear in $x$, and, with $x$ fixed, the function is linear in $y$.
  inner_product: >-
    $(x, y) \mapsto x_1 y_1 - x_2 y_2$ is not an inner product, because it is not positive definite: $(0, 1)$ paired with itself gives $-1$.
  dot_product: >-
    $(x, y) \mapsto x_1 y_1 - x_2 y_2$ is not the dot product, because the dot product adds the products $x_1 y_1$ and $x_2 y_2$, but this form subtracts $x_2 y_2$.
---
