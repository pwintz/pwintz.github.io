---
published: false
title: 'One flip of a fair coin, reported by $n$ people'
level: high-school
description: >-
  A fair coin is flipped only once, and $n$ people write down the result: $1$ for heads or $0$ for tails.
values:
  law_of_large_numbers: 'Does not apply'
  law_of_truly_large_numbers: 'Does not apply'
is_not: [statistical_independence]
why:
  statistical_independence: >-
    The reports of one coin flip by $n$ people are not independent, because one report determines all of the other reports.
  law_of_large_numbers: >-
    The law of large numbers requires independent results, but all $n$ people report the same result.
    For every $n$, the average of the reports is $0$ or $1$, so the average does not approach the expected value, $1/2$.
  law_of_truly_large_numbers: >-
    The law of truly large numbers requires independent trials, but all $n$ people report the same result.
    For every $n$, the probability that at least one person reports heads is $1/2$, so the probability does not approach $1$.
---
