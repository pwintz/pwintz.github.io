---
published: false
title: 'The filter with transfer function $H(s) = s/(s^2 + s + 1)$'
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
      - { f: "w/sqrt((1 - w^2)^2 + w^2)", from: 0 }
    segments:
      - { from: [0, 0.7071], to: [5, 0.7071], color: 6, dash: true, key: '1/\sqrt{2}' }
    points:
      - { at: [1, 1], label: '\omega = 1', label_side: n }
  caption: |-
    The gain $\abs{H(i \omega)}$ of the filter $H(s) = s/(s^2 + s + 1)$ against the angular frequency $\omega$, and the level $1/\sqrt{2}$ (dashed).
  alt: "The gain of the filter H(s) = s/(s^2 + s + 1), which is 0 at ω = 0, rises to 1 at the center frequency ω = 1, and falls back toward 0 as ω grows."
is: [band_pass_filter]
is_not: [band_stop_filter]
values:
  bandwidth_system: '$\omega_2 - \omega_1 = 1$ rad/s'
why:
  band_pass_filter: >-
    The filter with transfer function $H(s) = s/(s^2 + s + 1)$ is a band-pass filter, because its gain $\abs{H(i \omega)} = \omega / \sqrt{(1 - \omega^2)^2 + \omega^2}$ is $1$ at $\omega = 1$ and decreases toward $0$ as $\omega \to 0$ and as $\omega \to \infty$.
  band_stop_filter: >-
    The filter with transfer function $H(s) = s/(s^2 + s + 1)$ is not a band-stop filter, because its gain is largest at $\omega = 1$, not smallest.
  bandwidth_system: |-
    The bandwidth of the filter with transfer function $H(s) = s/(s^2 + s + 1)$ is $1$ rad/s.
    The gain $\omega / \sqrt{(1 - \omega^2)^2 + \omega^2}$ equals $1/\sqrt{2}$ where $\abs{1 - \omega^2} = \omega$, which is at

    $$\omega_1 = \frac{\sqrt{5} - 1}{2} \approx 0.618 \quad \text{and} \quad \omega_2 = \frac{\sqrt{5} + 1}{2} \approx 1.618,$$

    so $\omega_2 - \omega_1 = 1$.
---
