---
published: false
title: 'The transfer function $G(s) = 1/(s + 1)^2$'
level: undergraduate
is: [
  proper_transfer_function,
  strictly_proper_transfer_function
]
is_not: [
  positive_real,
  strictly_positive_real,
  biproper_transfer_function
]
values:
  relative_degree: '$2$'
  impulse_response: '$g(t) = t e^{-t}$ for $t \geq 0$'
  transfer_function: '$G(s) = 1/(s + 1)^2$'
  frequency_response: '$G(i \omega) = 1/(1 + i \omega)^2$'
why:
  positive_real: >-
    The transfer function $G(s) = 1/(s + 1)^2$ is not positive real, even though its poles have negative real parts, because $\operatorname{Re}\bigl(G(i \omega)\bigr) = (1 - \omega^2)/(1 + \omega^2)^2$ is negative for $\omega > 1$: its relative degree $2$ lets its phase pass $-90^{\circ}$.
  strictly_positive_real: >-
    The transfer function $G(s) = 1/(s + 1)^2$ is not strictly positive real, because it is not even positive real: $\operatorname{Re}\bigl(G(i \omega)\bigr) < 0$ for $\omega > 1$.
  proper_transfer_function: >-
    The transfer function $G(s) = 1/(s + 1)^2$ is proper, because its numerator has degree $0$, which is at most the degree $2$ of its denominator.
  strictly_proper_transfer_function: |-
    The transfer function $G(s) = 1/(s + 1)^2$ is strictly proper, because its numerator has degree $0$, which is less than the degree $2$ of its denominator.
    Its relative degree is $2$, so its gain falls by $40$ dB per decade at high frequencies.
  biproper_transfer_function: >-
    The transfer function $G(s) = 1/(s + 1)^2$ is not biproper, because its numerator has degree $0$ and its denominator has degree $2$.
  relative_degree: >-
    The transfer function $G(s) = 1/(s + 1)^2$ has relative degree $2$, because its denominator $(s + 1)^2 = s^2 + 2s + 1$ has degree $2$ and its numerator has degree $0$.
  impulse_response: >-
    The impulse response of $G(s) = 1/(s + 1)^2$ is $g(t) = t e^{-t}$ for $t \geq 0$, because the inverse Laplace transform of $1/(s + 1)^2$ is $t e^{-t}$.
  transfer_function: >-
    The transfer function $G(s) = 1/(s + 1)^2$ is the Laplace transform of its impulse response $t e^{-t}$.
  frequency_response: >-
    The frequency response of $G(s) = 1/(s + 1)^2$ is $G(i \omega) = 1/(1 + i \omega)^2$, the transfer function on the imaginary axis $s = i \omega$.
---
