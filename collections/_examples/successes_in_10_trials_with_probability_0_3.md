---
published: false
title: 'The number $X$ of successes in $10$ independent trials, each a success with probability $0.3$'
level: high-school
figure:
  widget: discrete-distribution
  params:
    dist: binomial
    n: 10
    p: 0.3
    k: 3
    mean: true
    fixed: true
  alt: "Bars of the probabilities P(X = k), for k = 0, 1, …, 10, of the number X of successes in 10 independent trials, each a success with probability 0.3, with the probability of the value k that the reader chooses worked out, and a line at the expected value E[X] = 3."
is: [discrete_distribution, binomial_distribution]
values:
  binomial_distribution: '$n = 10$ and $p = 0.3$'
  expected_value: '$\mathbb{E}[X] = 10(0.3) = 3$'
why:
  discrete_distribution: >-
    The number $X$ of successes in $10$ independent trials, each a success with probability $0.3$, has a discrete distribution, because $X$ takes one of the $11$ values $0, 1, \dots, 10$.
  binomial_distribution: >-
    The number $X$ of successes in $10$ independent trials, each a success with probability $0.3$, has a binomial distribution with $n = 10$ and $p = 0.3$, because the trials are independent and each one succeeds with the same probability.
  expected_value: >-
    The expected number of successes in $10$ independent trials, each a success with probability $0.3$, is $\mathbb{E}[X] = 10(0.3) = 3$: the number of trials times the probability of a success.
---
