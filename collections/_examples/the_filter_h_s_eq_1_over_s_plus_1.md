---
published: false
title: 'The filter with transfer function $H(s) = 1/(s + 1)$'
level: undergraduate
figure:
  widget: function-plot
  params:
    var: w
    var_tex: '\omega'
    y_var: '\abs{H(i \omega)}'
    x: [0, 5]
    y: [0, 1.15]
    curves:
      - { f: "1/sqrt(1 + w^2)", from: 0 }
    segments:
      - { from: [0, 0.7071], to: [5, 0.7071], color: 6, dash: true, key: '1/\sqrt{2}' }
    points:
      - { at: [1, 0.7071], label: '\omega = 1', label_side: ne }
  caption: |-
    The gain $\abs{H(i \omega)}$ of the filter $H(s) = 1/(s + 1)$ against the angular frequency $\omega$, and the level $1/\sqrt{2}$ (dashed).
  alt: "The gain of the filter H(s) = 1/(s + 1), which is 1 at ω = 0 and falls toward 0 as ω grows, passing the level 1/√2 at the cutoff ω = 1."
is: [
  low_pass_filter,
  proper_transfer_function,
  strictly_proper_transfer_function,
  positive_real
]
is_not: [
  high_pass_filter,
  biproper_transfer_function
]
values:
  bandwidth_system: '$\omega_B = 1$ rad/s, or $f_B = 1/(2 \pi) \approx 0.16$ Hz'
  relative_degree: '$1$'
  impulse_response: '$h(t) = e^{-t}$ for $t \geq 0$'
  transfer_function: '$H(s) = 1/(s + 1)$'
  frequency_response: '$H(i \omega) = 1/(1 + i \omega)$'
why:
  low_pass_filter: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ is a low-pass filter, because its gain $\abs{H(i \omega)} = 1/\sqrt{1 + \omega^2}$ is close to $1$ for $\omega$ much smaller than $1$ and decreases toward $0$ as $\omega$ increases.
  high_pass_filter: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ is not a high-pass filter, because its gain $1/\sqrt{1 + \omega^2}$ is largest at the frequency $0$.
  bandwidth_system: >-
    The bandwidth of the filter with transfer function $H(s) = 1/(s + 1)$ is $\omega_B = 1$ rad/s, because its gain $1/\sqrt{1 + \omega^2}$ is largest at $\omega = 0$, where it is $1$, and equals $1/\sqrt{2}$ at $\omega = 1$.
  proper_transfer_function: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ is proper, because its numerator has degree $0$, which is at most the degree $1$ of its denominator.
  strictly_proper_transfer_function: |-
    The filter with transfer function $H(s) = 1/(s + 1)$ is strictly proper, because its numerator has degree $0$, which is less than the degree $1$ of its denominator.
    Its gain $\abs{H(i \omega)} = 1/\sqrt{1 + \omega^2}$ tends to $0$ as $\omega \to \infty$.
  biproper_transfer_function: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ is not biproper, because its numerator has degree $0$ and its denominator has degree $1$, so $H(s) \to 0$ as $\abs{s} \to \infty$.
  positive_real: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ is positive real, because its only pole, $-1$, is in the left half-plane, and $\operatorname{Re}\bigl(H(i \omega)\bigr) = 1/(1 + \omega^2) > 0$ for every $\omega$.
  relative_degree: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ has relative degree $1$, because its denominator has degree $1$ and its numerator has degree $0$.
  impulse_response: >-
    The impulse response of the filter with transfer function $H(s) = 1/(s + 1)$ is $h(t) = e^{-t}$ for $t \geq 0$, because the inverse Laplace transform of $1/(s + 1)$ is $e^{-t}$.
  transfer_function: >-
    The transfer function of the filter with transfer function $H(s) = 1/(s + 1)$ is $H(s)$ itself, the Laplace transform of its impulse response $e^{-t}$.
  frequency_response: >-
    The frequency response of the filter with transfer function $H(s) = 1/(s + 1)$ is $H(i \omega) = 1/(1 + i \omega)$, the transfer function on the imaginary axis $s = i \omega$.
---
