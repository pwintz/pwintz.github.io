---
published: false
title: 'Integrator $\dot{x} = u$, $y = x$'
level: undergraduate
is: [
  passive,
  lossless,
  positive_real,
  proper_transfer_function,
  strictly_proper_transfer_function
]
is_not: [
  strictly_positive_real,
  input_strictly_passive,
  output_strictly_passive,
  strictly_passive,
  input_to_state_stable,
  biproper_transfer_function
]
values:
  relative_degree: '$1$'
  impulse_response: '$h(t) = 1$ for $t \geq 0$'
  transfer_function: '$G(s) = 1/s$'
  frequency_response: '$G(i \omega) = 1/(i \omega)$ for $\omega \neq 0$'
why:
  positive_real: >-
    The integrator $\dot{x} = u$, $y = x$, with the transfer function $1/s$, is positive real: its only pole, $s = 0$, is simple with the residue $1 > 0$, and $\operatorname{Re}\bigl(1/(i \omega)\bigr) = 0$ for every $\omega \neq 0$.
  strictly_positive_real: >-
    The integrator $\dot{x} = u$, $y = x$, with the transfer function $1/s$, is not strictly positive real, because its pole $s = 0$ does not have negative real part: shifting it to $1/(s - \varepsilon)$ puts the pole in the right half-plane.
  strictly_passive: >-
    The integrator is not strictly passive, because it dissipates no energy: $\dot{V} = u y$ exactly, with $V = \frac{1}{2} x^2$.
  lossless: >-
    The integrator is lossless, because, with $V = \frac{1}{2} x^2$, $\dot{V} = x u = u y$ exactly.
  input_to_state_stable: >-
    The integrator is not input-to-state stable, because the constant input $u = 1$ produces the unbounded state $x(t) = x(0) + t$.
  passive: >-
    The integrator is passive, because, with $V = \frac{1}{2} x^2$, $\dot{V} = x u = u y$, so the stored energy $V$ grows by no more than the energy $u y$ supplied.
  input_strictly_passive: >-
    The integrator is not input strictly passive, because $\dot{V} = u y$ exactly, with $V = \frac{1}{2} x^2$, leaving no margin $\varepsilon u^2$.
  output_strictly_passive: >-
    The integrator is not output strictly passive, because $\dot{V} = u y$ exactly, with $V = \frac{1}{2} x^2$, leaving no margin $\varepsilon y^2$.
  proper_transfer_function: >-
    The integrator $\dot{x} = u$, $y = x$ has the proper transfer function $G(s) = 1/s$, because its numerator has degree $0$, which is at most the degree $1$ of its denominator.
  strictly_proper_transfer_function: |-
    The integrator $\dot{x} = u$, $y = x$ has the strictly proper transfer function $G(s) = 1/s$, because its numerator has degree $0$, which is less than the degree $1$ of its denominator.
    In its state-space form, $D = 0$: the input $u$ does not appear in the output $y = x$.
  biproper_transfer_function: >-
    The integrator $\dot{x} = u$, $y = x$ does not have a biproper transfer function, because the numerator of $G(s) = 1/s$ has degree $0$ and its denominator has degree $1$.
  relative_degree: >-
    The integrator $\dot{x} = u$, $y = x$ has relative degree $1$, because the input appears after differentiating the output once: $\dot{y} = u$.
  impulse_response: >-
    The impulse response of the integrator $\dot{x} = u$, $y = x$ is the unit step, $h(t) = 1$ for $t \geq 0$, because the integral of the Dirac delta is $1$ after time $0$.
  transfer_function: >-
    The transfer function of the integrator $\dot{x} = u$, $y = x$ is $1/s$, because $s X(s) = U(s)$ when the state starts at $0$.
  frequency_response: >-
    The frequency response of the integrator $\dot{x} = u$, $y = x$ is $G(i \omega) = 1/(i \omega)$ for $\omega \neq 0$, so its gain $1/\abs{\omega}$ grows without bound as $\omega \to 0$.
---
