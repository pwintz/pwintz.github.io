---
published: false
title: 'The probability that a coin favors heads ($\theta > \frac{1}{2}$), after seven heads in ten flips'
level: undergraduate
values:
  frequentist_probability: 'Undefined'
  bayesian_probability: '$P(\theta > \tfrac{1}{2} \mid x) \approx 0.887$'
why:
  frequentist_probability: >-
    The frequentist probability that a coin favors heads is undefined, because the probability of heads $\theta$ is a fixed number, so the statement "$\theta > 1/2$" is either true or false; a frequentist instead reports a test or a confidence interval.
  bayesian_probability: >-
    The Bayesian probability that a coin favors heads, after seven heads in ten flips, is about $0.887$, from a uniform prior.
    The posterior distribution of $\theta$ is Beta(8, 4), which assigns the probability $232/2048 \approx 0.113$ to $\theta \leq 1/2$, and $1 - 0.113 = 0.887$.
---
