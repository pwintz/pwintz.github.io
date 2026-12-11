---
published: false
title: 'A 7-day moving average of daily temperatures'
level: high-school
figure:
  widget: function-plot
  params:
    var: q
    var_tex: '\nu'
    y_var: 'G(\nu)'
    x: [0, 0.5]
    y: [0, 1.1]
    curves:
      - { f: "abs(sin(7 pi q)/(7 sin(pi q)))", from: 0.0005 }
    points:
      - { at: [0.142857, 0], label: '1/7', label_side: n }
      - { at: [0.285714, 0], label: '2/7', label_side: n }
      - { at: [0.428571, 0], label: '3/7', label_side: n }
  caption: |-
    The gain $G(\nu)$ of the 7-day moving average for a sinusoid with $\nu$ cycles per day, from $\nu = 0$ (no change) to $\nu = 1/2$ (the fastest change that daily values can show).
  alt: "The gain of a 7-day moving average against the frequency in cycles per day. The gain is 1 for slow changes near frequency 0 and much smaller for fast changes, and it is 0 for cycles that repeat every 7 days, every 3.5 days, and every 7/3 days."
detail: >-
  The value for each day is the average of the temperatures of that day and the $6$ days before it.
is: [low_pass_filter]
is_not: [high_pass_filter]
why:
  low_pass_filter: >-
    A 7-day moving average of daily temperatures is a low-pass filter, because it keeps the slow changes of the temperature over the seasons and weakens the fast changes from day to day.
  high_pass_filter: >-
    A 7-day moving average of daily temperatures is not a high-pass filter, because it weakens the fast changes of the temperature from day to day, instead of passing them.
---
