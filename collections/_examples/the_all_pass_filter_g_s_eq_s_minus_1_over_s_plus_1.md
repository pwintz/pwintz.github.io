---
published: false
title: 'The all-pass filter $G(s) = (s - 1)/(s + 1)$'
level: undergraduate
description: >-
  A stable filter whose gain $\abs{G(i \omega)}$ is $1$ at every frequency, but whose phase falls from $180^{\circ}$ at $\omega = 0$ to $0^{\circ}$ as $\omega \to \infty$.
is: [
  proper_transfer_function,
  biproper_transfer_function
]
is_not: [
  strictly_proper_transfer_function,
  positive_real
]
why:
  proper_transfer_function: >-
    The all-pass filter $G(s) = (s - 1)/(s + 1)$ is proper, because its numerator and its denominator both have degree $1$.
  biproper_transfer_function: >-
    The all-pass filter $G(s) = (s - 1)/(s + 1)$ is biproper, because its numerator and its denominator both have degree $1$, so $G(s) \to 1$ as $\abs{s} \to \infty$.
  strictly_proper_transfer_function: >-
    The all-pass filter $G(s) = (s - 1)/(s + 1)$ is not strictly proper, because its numerator has the same degree as its denominator.
  positive_real: >-
    The all-pass filter $G(s) = (s - 1)/(s + 1)$ is not positive real, even though its only pole, $-1$, is in the left half-plane, because $\operatorname{Re}\bigl(G(i \omega)\bigr) = (\omega^2 - 1)/(\omega^2 + 1)$ is negative for $\abs{\omega} < 1$; for example, $G(0) = -1$.
---
