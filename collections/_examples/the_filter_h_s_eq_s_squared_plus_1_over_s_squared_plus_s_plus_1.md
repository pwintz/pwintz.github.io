---
published: false
title: 'The filter with transfer function $H(s) = (s^2 + 1)/(s^2 + s + 1)$'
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
      - { f: "abs(1 - w^2)/sqrt((1 - w^2)^2 + w^2)", from: 0 }
    segments:
      - { from: [0, 0.7071], to: [5, 0.7071], color: 6, dash: true, key: '1/\sqrt{2}' }
    points:
      - { at: [1, 0], label: '\omega = 1', label_side: n }
  caption: |-
    The gain $\abs{H(i \omega)}$ of the filter $H(s) = (s^2 + 1)/(s^2 + s + 1)$ against the angular frequency $\omega$, and the level $1/\sqrt{2}$ (dashed).
  alt: "The gain of the filter H(s) = (s^2 + 1)/(s^2 + s + 1), which is 1 at ω = 0, falls to 0 at the center frequency ω = 1, and rises back toward 1 as ω grows."
is: [band_stop_filter]
is_not: [band_pass_filter]
why:
  band_stop_filter: >-
    The filter with transfer function $H(s) = (s^2 + 1)/(s^2 + s + 1)$ is a band-stop filter, because its gain $\abs{H(i \omega)} = \abs{1 - \omega^2} / \sqrt{(1 - \omega^2)^2 + \omega^2}$ is $0$ at $\omega = 1$ and increases toward $1$ as $\omega \to 0$ and as $\omega \to \infty$.
  band_pass_filter: >-
    The filter with transfer function $H(s) = (s^2 + 1)/(s^2 + s + 1)$ is not a band-pass filter, because its gain is $0$ at the center frequency $\omega = 1$, where a band-pass filter's gain is largest.
---
