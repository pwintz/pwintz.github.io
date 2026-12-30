---
title: 'The series $1 + 1/2 + 1/4 + 1/8 + \dots$'
level: high-school
figure:
  widget: function-plot
  params:
    var: n
    y_var: S_n
    x: [-0.5, 16]
    y: [-0.1, 2.3]
    curves:
      - { f: "2 - 1/2^n", from: 0, to: 15, discrete: true }
      - { f: "2", dash: true, color: 1, key: '\sum_{k=0}^{\infty} 1/2^k = 2' }
    select: { n: 2, color: 2, tex: '2 - \frac{1}{2^{@}}' }
  alt: "The partial sums of the series, which start at 1 and increase toward 2: each step covers half of the distance that is left. The value of a selected partial sum is calculated."
is: [convergent_series]
is_not: [divergent_series]
values:
  partial_sum: '$S_n = 2 - 1/2^n$ for $n \geq 0$: $1, 3/2, 7/4, 15/8, \dots$'
  convergent_series: '$\sum_{k=0}^{\infty} 1/2^k = 2$'
why:
  partial_sum: >-
    The first partial sum, $S_0 = 1$, is $1$ less than $2$.
    Each term after the first is half of the difference between $2$ and the sum of the terms before it, so adding the term halves the difference.
  convergent_series: >-
    The series converges to $2$, because the difference $1/2^n$ between $2$ and the partial sum $S_n$ gets as close to $0$ as you want as $n$ grows.
  divergent_series: >-
    The series does not diverge, even though it has infinitely many positive terms, because its partial sums get closer and closer to $2$.
---
