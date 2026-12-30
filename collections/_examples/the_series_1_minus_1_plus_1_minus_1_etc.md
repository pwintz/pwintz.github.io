---
title: 'The series $1 - 1 + 1 - 1 + \dots$'
level: high-school
figure:
  widget: function-plot
  params:
    var: n
    y_var: S_n
    x: [-0.5, 16]
    y: [-0.3, 1.4]
    curves:
      - { f: "(1 + (-1)^n)/2", from: 0, to: 15, discrete: true }
    select: { n: 2, color: 2, tex: '\frac{1 + (-1)^{@}}{2}' }
  alt: "The partial sums of the series, which alternate between 1 and 0. The value of a selected partial sum is calculated."
is: [divergent_series]
is_not: [convergent_series]
values:
  partial_sum: '$S_n = (1 + (-1)^n)/2$ for $n \geq 0$: $1, 0, 1, 0, \dots$'
why:
  partial_sum: >-
    The first partial sum is $S_0 = 1$.
    After that, the terms take turns subtracting $1$ and adding $1$, so $S_n = 1$ if $n$ is even, and $S_n = 0$ if $n$ is odd.
  divergent_series: >-
    The series diverges, because its partial sums oscillate between $1$ and $0$, so they do not settle down toward any one number.
  convergent_series: >-
    The series does not converge, because its partial sums keep returning to both $1$ and $0$.
    Grouping the terms as $(1 - 1) + (1 - 1) + \dots$ seems to give the sum $0$, but the grouping skips every partial sum that equals $1$.
---
