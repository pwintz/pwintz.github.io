---
published: false
title: 'A uniform random number $X$ on $[0, 1]$'
level: undergraduate
is: [continuous_distribution]
is_not: [
  discrete_distribution,
  mixed_distribution,
  singular_distribution
]
values:
  probability_density: '$f(x) = 1$ for $0 \leq x \leq 1$, and $0$ otherwise'
  cumulative_distribution_function: '$F(x) = x$ for $0 \leq x \leq 1$'
  probability_mass_function: 'None'
  probability_measure: '$P(a \leq X \leq b) = b - a$ for $0 \leq a \leq b \leq 1$'
  probability_distribution: 'The uniform distribution on $[0, 1]$'
why:
  probability_density: >-
    A uniform random number on $[0, 1]$ has density $1$ on $[0, 1]$, because the probability of each subinterval equals its length.
  cumulative_distribution_function: >-
    The cumulative distribution function of a uniform random number on $[0, 1]$ is $F(x) = P(X \leq x) = x$ on $[0, 1]$, the length of $[0, x]$.
  probability_mass_function: >-
    A uniform random number on $[0, 1]$ has no probability mass function, because every single value has probability $0$.
  discrete_distribution: >-
    A uniform random number on $[0, 1]$ does not have a discrete distribution, because every single value has probability $0$.
  continuous_distribution: >-
    A uniform random number on $[0, 1]$ has a continuous distribution, with density $1$ on $[0, 1]$.
  mixed_distribution: >-
    A uniform random number on $[0, 1]$ does not have a mixed distribution, because no single value has positive probability.
  singular_distribution: >-
    A uniform random number on $[0, 1]$ does not have a singular distribution, because every set of length $0$ has probability $0$.
  probability_measure: >-
    The probability measure of a uniform random number $X$ on $[0, 1]$ assigns to each interval $[a, b] \subseteq [0, 1]$ its length $b - a$, because $X$ is equally likely to land anywhere in $[0, 1]$.
  probability_distribution: >-
    The distribution of a uniform random number on $[0, 1]$ is the uniform distribution on $[0, 1]$, because the probability that the number lands in a subinterval is the length of the subinterval.
---
