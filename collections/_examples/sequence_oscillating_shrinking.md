---
title: 'The sequence $a_n = (-1)^n (1 + 1/n)$, for $n \geq 1$: $-2, \frac{3}{2}, -\frac{4}{3}, \frac{5}{4}, \dots$'
level: undergraduate
figure:
  widget: function-plot
  params:
    var: n
    y_var: a_n
    x: [0, 32]
    y: [-2.3, 1.8]
    curves:
      - { f: "(-1)^n (1 + 1/n)", from: 1, to: 30, discrete: true }
      - { f: "1", dash: true, color: 1 }
      - { f: "-1", dash: true, same: true }
    select: { n: 3, tex: '(-1)^{@} \left(1 + \frac{1}{@}\right)', color: 8 }
  caption: |-
    The terms $a_n = (-1)^n (1 + 1/n)$, for $n$ from $1$ to $30$, with the lines $y = 1$ and $y = -1$ (dashed).
  alt: "The terms of the sequence, which alternate between values above 1 and below -1 and approach 1 and -1."
values:
  minimum: '$\min_n a_n = a_1 = -2$'
  maximum: '$\max_n a_n = a_2 = \frac{3}{2}$'
  infimum: '$\inf_n a_n = -2$'
  supremum: '$\sup_n a_n = \frac{3}{2}$'
  liminf: '$\liminf_{n \to \infty} a_n = -1$'
  limsup: '$\limsup_{n \to \infty} a_n = 1$'
  limit_of_sequence: '$\lim_{n \to \infty} a_n$ does not exist'
why:
  maximum: >-
    The maximum of the sequence $a_n = (-1)^n (1 + 1/n)$ is $a_2 = 3/2$, because the odd terms are negative and the even terms $1 + 1/n$ decrease as $n$ grows.
  limsup: >-
    The limit superior of the sequence $a_n = (-1)^n (1 + 1/n)$ is $1$, because the even terms $1 + 1/n$ decrease toward $1$.
    Early terms affect the supremum, but not the limit superior.
  liminf: >-
    The limit inferior of the sequence $a_n = (-1)^n (1 + 1/n)$ is $-1$, because the odd terms $-(1 + 1/n)$ increase toward $-1$.
  minimum: >-
    The minimum of the sequence $a_n = (-1)^n (1 + 1/n)$ is $a_1 = -2$, because the even terms are positive and the odd terms $-(1 + 1/n)$ increase as $n$ grows.
---
