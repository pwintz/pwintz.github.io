---
published: false
title: 'Removing the slow drift of the baseline from an electrocardiogram (ECG)'
level: high-school
figure:
  widget: function-plot
  aspect: 16 / 9
  params:
    var: f
    y_var: '\abs{H(f)}'
    x: [0, 4]
    y: [0, 1.15]
    curves:
      - { f: "f/sqrt(f^2 + 0.25)", from: 0 }
    segments:
      - { from: [0.5, 0], to: [0.5, 0.7071], color: 6, dash: true, key: 'f_c = 0.5 \text{ Hz}' }
    points:
      - { at: [0.2, 0.3714], label: '\text{drift}', label_side: e }
      - { at: [1.2, 0.9231], label: '\text{heartbeat}', label_side: s }
  caption: |-
    The gain $\abs{H(f)}$ of a first-order high-pass filter with cutoff frequency $f_c = 0.5$ Hz against the frequency $f$ in hertz, at a drift of $0.2$ Hz and a heartbeat rate of $1.2$ Hz.
  alt: "The gain of a high-pass filter with cutoff frequency 0.5 hertz, which is about 0.37 for a slow drift at 0.2 hertz and about 0.92 for heartbeats at 1.2 hertz, so the filter weakens the drift and passes the heartbeats."
detail: >-
  The [voltage](/dictionary/definitions/voltage) that an electrocardiogram records drifts slowly up and down as the patient breathes and moves; a filter removes this drift and keeps the fast spikes of the heartbeats.
is: [high_pass_filter]
is_not: [low_pass_filter]
why:
  high_pass_filter: >-
    Removing the slow drift of the baseline from an electrocardiogram is high-pass filtering, because the filter weakens the low frequencies of the drift, below about $0.5$ Hz, and passes the higher frequencies of the heartbeats.
  low_pass_filter: >-
    Removing the slow drift of the baseline from an electrocardiogram is not low-pass filtering, because the filter weakens the slow drift, instead of passing it.
---
