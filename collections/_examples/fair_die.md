---
title: 'The roll of a fair die'
level: high-school
figure:
  widget: weighted-average
  params:
    fixed: true
    mode: expected
    values: [1, 2, 3, 4, 5, 6]
    weights: [1/6, 1/6, 1/6, 1/6, 1/6, 1/6]
  caption: |-
    The expected value of the roll of a fair die.
is: [discrete_distribution]
is_not: [
  continuous_distribution,
  mixed_distribution,
  singular_distribution
]
values:
  probability_mass_function: '$p(k) = \frac{1}{6}$ for $k = 1, \dots, 6$'
  cumulative_distribution_function: '$F(x) = \frac{\lfloor x \rfloor}{6}$ for $0 \leq x \leq 6$'
  # probability_density: 'None'
  expected_value: '$\mathbb{E}[X] = 3.5$'
  median: '$\frac{3 + 4}{2} = 3.5$'
  mode: 'Every outcome, $1$ through $6$'
  variance: '$\operatorname{Var}(X) = \mathbb{E}[X^2] - 3.5^2 = \frac{91}{6} - \frac{49}{4} = \frac{35}{12} \approx 2.92$'
  standard_deviation: '$\sqrt{35 / 12} \approx 1.71$'
  probability_measure: '$P(A) = \abs{A} / 6$ for every set $A \subseteq \setdef{1, 2, 3, 4, 5, 6}$'
  probability_distribution: '$P(X = k) = 1/6$ for $k = 1, \dots, 6$'
why:
  expected_value: |-
    The expected value of the roll of a fair die is $3.5$, because

    $$\mathbb{E}[X] = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3.5.$$

    The expected value $3.5$ is not a possible outcome of the roll.
  mode: >-
    Every outcome of the roll of a fair die is a mode, because every outcome $1$ through $6$ is equally likely.
  median: >-
    The expected value and the median of a fair die roll are both $3.5$, which is not a possible outcome.
  probability_mass_function: >-
    The roll of a fair die has the probability mass function $p(k) = 1/6$, because each of the $6$ outcomes is equally likely.
  cumulative_distribution_function: >-
    The cumulative distribution function of a fair die roll is a staircase, rising by $1/6$ at each of $1, 2, \dots, 6$, because $P(X \leq x)$ counts the outcomes at most $x$.
  # probability_density: >-
  #   The roll of a fair die has no probability density, because each single value has positive probability, and a density gives every single value probability $0$.
  discrete_distribution: >-
    The roll of a fair die has a discrete distribution, because the roll takes one of the $6$ values $1, 2, \dots, 6$.
  continuous_distribution: >-
    The roll of a fair die does not have a continuous distribution, because each of the values $1, \dots, 6$ has probability $1/6$.
  mixed_distribution: >-
    The roll of a fair die does not have a mixed distribution, because all of its probability is on single values.
  singular_distribution: >-
    The roll of a fair die does not have a singular distribution, because single values have positive probability.
  probability_measure: >-
    The probability measure of a fair die roll assigns to each event $A$ the number of outcomes in $A$ divided by $6$, because each of the $6$ outcomes has probability $1/6$, and the probabilities of events with no outcomes in common add.
  probability_distribution: >-
    The distribution of the roll $X$ of a fair die gives each of the values $1, \dots, 6$ the probability $1/6$, because the $6$ faces are equally likely.
---
