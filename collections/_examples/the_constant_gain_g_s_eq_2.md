---
published: false
title: 'The constant gain $G(s) = 2$'
level: undergraduate
description: >-
  The transfer function of a system whose output is twice its input, $y = 2u$, such as an ideal amplifier.
is: [
  proper_transfer_function,
  biproper_transfer_function,
  positive_real
]
is_not: [strictly_proper_transfer_function]
values:
  relative_degree: '$0$'
why:
  proper_transfer_function: >-
    The constant gain $G(s) = 2$ is proper, because its numerator $2$ and its denominator $1$ both have degree $0$.
  biproper_transfer_function: >-
    The constant gain $G(s) = 2$ is biproper, because its numerator and its denominator both have degree $0$; its inverse $1/G(s) = 1/2$ is also proper.
  strictly_proper_transfer_function: >-
    The constant gain $G(s) = 2$ is not strictly proper, because $G(s) = 2$ does not tend to $0$ as $\abs{s} \to \infty$: the input passes straight to the output.
  positive_real: >-
    The constant gain $G(s) = 2$ is positive real, because it has no poles and $\operatorname{Re}\bigl(G(i \omega)\bigr) = 2 > 0$ for every $\omega$.
  relative_degree: >-
    The constant gain $G(s) = 2$ has relative degree $0$, because its numerator and its denominator both have degree $0$: the input appears in the output $y = 2u$ without differentiating.
---
