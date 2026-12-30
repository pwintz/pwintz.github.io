---
title: 'Rolling a fair die repeatedly'
level: high-school
values:
  uniform_distribution: 'Each roll: uniform on $\setdef{1, 2, 3, 4, 5, 6}$'
  bernoulli_distribution: 'Whether a roll is a six: Bernoulli with $p = \frac{1}{6}$'
  binomial_distribution: 'The number of sixes in the first $12$ rolls: binomial with $n = 12$ and $p = \frac{1}{6}$'
  geometric_distribution: 'The number of rolls until the first six: geometric with $p = \frac{1}{6}$'
  normal_distribution: 'The average of the first $100$ rolls: approximately $\mathcal{N}(3.5, \frac{35}{1200})$'
  law_of_large_numbers: 'The average of the first $n$ rolls converges to $3.5$'
  central_limit_theorem: 'The average of the first $n$ rolls, for large $n$: approximately $\mathcal{N}(3.5, \frac{35}{12 n})$'
  law_of_truly_large_numbers: 'The probability of at least one six in $n$ rolls, $1 - (5/6)^n$, approaches $1$'
why:
  law_of_large_numbers: >-
    The rolls of a fair die are independent, and the expected value of each roll is $(1 + 2 + 3 + 4 + 5 + 6)/6 = 3.5$.
  central_limit_theorem: >-
    The rolls of a fair die are independent, and each roll has the expected value $3.5$ and the variance $35/12$, so the average of $n$ rolls has the expected value $3.5$ and the variance $35/(12 n)$.
  law_of_truly_large_numbers: >-
    The probability that a roll of a fair die is not a six is $5/6$, so the probability that none of $n$ rolls is a six is $(5/6)^n$, which approaches $0$ as $n$ grows.
    For example, the probability of at least one six is about $0.84$ for $10$ rolls.
  uniform_distribution: >-
    When a fair die is rolled, each roll has a uniform distribution, because each of the $6$ faces has the same probability $1/6$.
  bernoulli_distribution: >-
    When a fair die is rolled, the indicator that a roll is a six has a Bernoulli distribution, because the indicator equals $1$ with probability $1/6$ and $0$ otherwise.
  binomial_distribution: >-
    When a fair die is rolled $n$ times, the number of sixes has a binomial distribution, because the number of sixes counts the successes in $n$ independent trials with success probability $1/6$; the expected number is $2$.
  geometric_distribution: >-
    When a fair die is rolled repeatedly, the number of rolls up to and including the first six has a geometric distribution, because the number counts the trials until the first success; the expected number is $6$.
  normal_distribution: >-
    The average value of rolling a fair die repeatedly never has a normal distribution(for any number of roll), but when a fair die rolled a large number of times, say $n$ times, the average roll is approximately normal by the central limit theorem, with mean $3.5$ and variance $(35/12)/100 = 35/1200$; .
---
