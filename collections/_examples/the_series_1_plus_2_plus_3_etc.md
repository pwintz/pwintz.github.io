---
title: 'The series $1 + 2 + 3 + \dots$'
level: high-school
figure:
  widget: function-plot
  params:
    var: n
    y_var: S_n
    x: [0, 16]
    y: [-6, 130]
    curves:
      - { f: "n*(n + 1)/2", from: 1, to: 15, discrete: true }
    select: { n: 3, color: 2, tex: '\frac{@ (@ + 1)}{2}' }
  alt: "The partial sums of the series, which start at 1, 3, 6, 10 and increase by more at each step. The value of a selected partial sum is calculated."
is: [divergent_series]
is_not: [convergent_series]
values:
  partial_sum: '$S_n = n(n + 1)/2$ for $n \geq 1$: $1, 3, 6, 10, \dots$'
why:
  partial_sum: >-
    Write the sum $1 + 2 + \dots + n$ above the same sum in reverse order, $n + \dots + 2 + 1$.
    Each of the $n$ columns adds up to $n + 1$, so $2 S_n = n(n + 1)$.
  divergent_series: >-
    The series diverges, because its partial sums $1, 3, 6, 10, \dots$ grow without bound.
  convergent_series: >-
    The series does not converge, because its partial sums grow past every number, so they do not get closer and closer to one number.
---
