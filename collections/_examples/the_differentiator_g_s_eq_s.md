---
published: false
title: 'The differentiator $G(s) = s$'
level: undergraduate
description: >-
  The transfer function of a system whose output is the derivative of its input, $y = \dot{u}$.
is_not: [
  proper_transfer_function,
  strictly_proper_transfer_function,
  biproper_transfer_function
]
values:
  relative_degree: '$-1$'
why:
  proper_transfer_function: >-
    The differentiator $G(s) = s$ is not proper, because its numerator has degree $1$, which is more than the degree $0$ of its denominator.
    Its gain $\abs{G(i \omega)} = \omega$ grows without bound as $\omega \to \infty$.
  strictly_proper_transfer_function: >-
    The differentiator $G(s) = s$ is not strictly proper, because its numerator has degree $1$, which is more than the degree $0$ of its denominator.
  biproper_transfer_function: >-
    The differentiator $G(s) = s$ is not biproper, because its numerator has degree $1$ and its denominator has degree $0$; its inverse $1/s$ is proper, but $s$ itself is not.
  relative_degree: >-
    The differentiator $G(s) = s$ has relative degree $-1$, because its denominator has degree $0$ and its numerator has degree $1$.
---
