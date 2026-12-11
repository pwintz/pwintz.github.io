---
title: 'The sequence $1, 2, 3, \dots$'
level: elementary
figure:
  widget: function-plot
  params:
    var: n
    y_var: a_n
    x: [0, 10.5]
    y: [-0.5, 11]
    curves:
      - { f: "n", from: 1, to: 10, discrete: true }
  caption: |-
    The terms $1, 2, 3, \dots, 10$.
  alt: "The terms of the sequence 1, 2, 3, and so on, which increase by 1 at each step."
is: [
  divergent_sequence,
  sequence
]
is_not: [
  bounded,
  cauchy_sequence,
  convergent_sequence
]
why:
  cauchy_sequence: >-
    The sequence $1, 2, 3, \dots$ is not Cauchy, because every two consecutive terms differ by $1$.
  divergent_sequence: >-
    The sequence $1, 2, 3, \dots$ is divergent because it diverges to $\infty$.
  bounded: >-
    The sequence $1, 2, 3, \dots$ is not bounded, because the terms grow past every number $M$.
  convergent_sequence: >-
    The sequence $1, 2, 3, \dots$ does not converge, because its terms grow without bound, so they do not get closer and closer to one number.
---
