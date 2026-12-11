---
published: false
title: 'The filter with transfer function $H(s) = s/(s + 1)$'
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
      - { f: "w/sqrt(1 + w^2)", from: 0 }
    segments:
      - { from: [0, 0.7071], to: [5, 0.7071], color: 6, dash: true, key: '1/\sqrt{2}' }
    points:
      - { at: [1, 0.7071], label: '\omega = 1', label_side: se }
  caption: |-
    The gain $\abs{H(i \omega)}$ of the filter $H(s) = s/(s + 1)$ against the angular frequency $\omega$, and the level $1/\sqrt{2}$ (dashed).
  alt: "The gain of the filter H(s) = s/(s + 1), which is 0 at ω = 0 and rises toward 1 as ω grows, passing the level 1/√2 at the cutoff ω = 1."
is: [high_pass_filter]
is_not: [low_pass_filter]
why:
  low_pass_filter: >-
    The filter with transfer function $H(s) = s/(s + 1)$ is not a low-pass filter, because its gain $\abs{H(i \omega)} = \omega/\sqrt{1 + \omega^2}$ is $0$ at the frequency $0$.
  high_pass_filter: >-
    The filter with transfer function $H(s) = s/(s + 1)$ is a high-pass filter, because its gain $\omega/\sqrt{1 + \omega^2}$ is close to $0$ for $\omega$ much smaller than $1$ and increases toward $1$ as $\omega$ increases.
---
