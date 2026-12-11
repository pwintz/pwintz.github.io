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
is: [low_pass_filter]
is_not: [high_pass_filter]
values:
  bandwidth_system: '$\omega_B = 1$ rad/s, or $f_B = 1/(2 \pi) \approx 0.16$ Hz'
why:
  low_pass_filter: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ is a low-pass filter, because its gain $\abs{H(i \omega)} = 1/\sqrt{1 + \omega^2}$ is close to $1$ for $\omega$ much smaller than $1$ and decreases toward $0$ as $\omega$ increases.
  high_pass_filter: >-
    The filter with transfer function $H(s) = 1/(s + 1)$ is not a high-pass filter, because its gain $1/\sqrt{1 + \omega^2}$ is largest at the frequency $0$.
  bandwidth_system: >-
    The bandwidth of the filter with transfer function $H(s) = 1/(s + 1)$ is $\omega_B = 1$ rad/s, because its gain $1/\sqrt{1 + \omega^2}$ is largest at $\omega = 0$, where it is $1$, and equals $1/\sqrt{2}$ at $\omega = 1$.
---
