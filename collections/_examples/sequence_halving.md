---
published: false
title: 'The sequence $a_n = 1/2^n$, for $n \geq 0$: $1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$'
level: elementary
figure:
  widget: function-plot
  params:
    var: n
    y_var: a_n
    x: [-0.5, 31]
    y: [-0.1, 1.15]
    curves:
      - { f: "1/2^n", from: 0, to: 29, discrete: true }
    select: { n: 2, tex: '\frac{1}{2^{@}}' }
  caption: |-
    The terms $a_n = 1/2^n$, for $n$ from $0$ to $29$.
  alt: "The terms of the sequence, which start at 1 and halve at each step, approaching 0."
is: [
  sequence,
  convergent_sequence
]
is_not: [divergent_sequence]
values:
  limit_of_sequence: '$\lim_{n \to \infty} a_n = 0$'
why:
  sequence: >-
    The list $1, 1/2, 1/4, 1/8, \dots$ is a sequence, because the list assigns the number $a_n = 1/2^n$ to each index $n \geq 0$.
  convergent_sequence: >-
    The sequence $a_n = 1/2^n$ converges, because $1/2^n$ gets as close to $0$ as you want as $n$ grows.
  divergent_sequence: >-
    The sequence $a_n = 1/2^n$ does not diverge, because the sequence converges to $0$.
  limit_of_sequence: >-
    The limit of the sequence $a_n = 1/2^n$ is $0$, because $1/2^n < \varepsilon$ for every $n > \log_2(1/\varepsilon)$.
---
