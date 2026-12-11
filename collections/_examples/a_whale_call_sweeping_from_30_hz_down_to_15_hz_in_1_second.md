---
published: false
title: 'A whale call that sweeps from $30$ Hz down to $15$ Hz in $1$ second'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-0.15, 1.35]
    y: [0, 36]
    var: t
    y_var: 'f'
    curves:
      - { f: "30 - 15 t", from: 0, to: 1, ends: "[]" }
    segments:
      - { from: [0, 30], to: [1.2, 30], color: 6, dash: true }
      - { from: [1, 15], to: [1.2, 15], color: 6, dash: true }
      - { from: [1.2, 15], to: [1.2, 30], color: 1, key: '\text{band from } 15 \text{ Hz to } 30 \text{ Hz}' }
  caption: |-
    The frequency $f$ (in hertz) of the call over its $1$ second (blue), and the band of frequencies from $15$ Hz to $30$ Hz that it sweeps through (orange).
  alt: "The frequency of a whale call against time: a line falling from 30 Hz at the start to 15 Hz after 1 second, with the band from 15 Hz to 30 Hz marked on the frequency axis."
values:
  bandwidth_signal: '$15$ Hz'
why:
  bandwidth_signal: >-
    The bandwidth of a whale call that sweeps from $30$ Hz down to $15$ Hz is $30 - 15 = 15$ Hz, the width of the band of frequencies that the call contains.
    At each moment, the call has nearly one frequency, but over the whole call, the frequencies fill the band from $15$ Hz to $30$ Hz.
---
Fin whales make calls like this one: low sounds that sweep down through frequencies near $20$ Hz in about one second, repeated many times.
Because a sound this low travels far in water, other whales can hear it hundreds of kilometers away.

A call that sweeps through a band of frequencies is called a _chirp_.
Radar and sonar systems send chirps for the same reason that a wide band helps a [matched filter](/dictionary/definitions/matched-filter): the wider the bandwidth, the more sharply the echo's delay can be measured.
