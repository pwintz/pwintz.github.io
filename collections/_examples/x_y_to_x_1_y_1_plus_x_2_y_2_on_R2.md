---
title: 'The dot product $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$'
level: undergraduate
is: [
  bilinear_form,
  inner_product,
  dot_product,
  tensor
]
is_not: [
  array,
  differential_form,
  lie_bracket
]
why:
  bilinear_form: >-
    The function $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$ is a bilinear form, because the function is linear in $x$ for each fixed $y$, and linear in $y$ for each fixed $x$.
  inner_product: >-
    The function $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$ is an inner product, because the function is bilinear, symmetric, and positive definite: $x_1^2 + x_2^2 > 0$ for $x \neq 0$.
  dot_product: >-
    The function $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$ is the dot product on $\reals^2$ by definition.
  tensor: >-
    The dot product $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$ is a tensor of type $(0, 2)$, because the dot product is a function of two vectors that is linear in each vector when the other vector is fixed.
  array: |-
    The dot product $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$ is not an array, because the dot product is a function of two vectors.
    The components of the dot product in the standard basis form the array

    $$\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},$$

    but, in another basis, the components form a different array.
  differential_form: >-
    The dot product $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$ is not a $2$-form, because the dot product is symmetric instead of alternating: swapping $x$ and $y$ does not change the sign of $x \cdot y$.
  lie_bracket: >-
    The dot product $(x, y) \mapsto x_1 y_1 + x_2 y_2$ on $\reals^2$ is not a Lie bracket, because the values of the dot product are numbers instead of vectors in $\reals^2$.
---
