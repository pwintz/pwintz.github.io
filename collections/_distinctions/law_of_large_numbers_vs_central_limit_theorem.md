---
published: false
title: Law of Large Numbers vs. Central Limit Theorem
kind: siblings
areas: [statistics]
summary: >
  The [law of large numbers](/dictionary/definitions/law-of-large-numbers) and the [central limit theorem](/dictionary/definitions/central-limit-theorem) describe the average $\bar{X}_n$ of a large number $n$ of [independent](/dictionary/definitions/statistical-independence) random values that have the same [probability distribution](/dictionary/definitions/probability-distribution).
  The law of large numbers says that $\bar{X}_n$ converges to the [expected value](/dictionary/definitions/expected-value) $\mu$.
  The central limit theorem says how $\bar{X}_n$ is spread out around $\mu$.
  That is, the distribution of $\bar{X}_n$ is approximately a [normal distribution](/dictionary/definitions/normal-distribution) with the [standard deviation](/dictionary/definitions/standard-deviation) $\sigma / \sqrt{n}$, where $\sigma$ is the standard deviation of one value.
relation:
  context: 'For independent random variables that have the same distribution and a finite variance:'
  relation: central limit theorem ⇒ weak law of large numbers
terms:
  - law_of_large_numbers
  - central_limit_theorem
examples_note: >-
  Each cell is what the theorem says about the averages in that row.
examples:
  - example: rolling_a_fair_die_repeatedly
    why: >-
      The average of many rolls of a fair die is close to $3.5$, by the law of large numbers.
      The central limit theorem says how close.
      For $100$ rolls, the average has the standard deviation $\sqrt{35/1200} \approx 0.17$, so the average is within $0.33$ of $3.5$ with a probability of about $95\%$.
  - example: averages_of_independent_values_from_a_pareto_distribution
    why: >-
      This Pareto distribution has the finite expected value $3$, so the law of large numbers applies to the averages.
      The variance of the distribution is infinite, so the central limit theorem does not apply.
  - example: averages_of_independent_values_from_a_cauchy_distribution
    why: >-
      The Cauchy distribution has no expected value and no variance, so neither theorem applies.
      The average of $n$ values has the same distribution as one value, so the averages do not approach a number, and their distribution does not approach a normal distribution.
see_also:
  - law_of_large_numbers_vs_law_of_truly_large_numbers
  - convergence_in_probability_vs_in_distribution
---
## What each theorem requires and concludes

Consider [independent](/dictionary/definitions/statistical-independence) [random variables](/dictionary/definitions/random-variable) that all have the same distribution.

| | [Law of large numbers](/dictionary/definitions/law-of-large-numbers) | [Central limit theorem](/dictionary/definitions/central-limit-theorem) |
|---|---|---|
| [Expected value](/dictionary/definitions/expected-value) $\mu$ | Finite | Finite |
| [Variance](/dictionary/definitions/variance) $\sigma^2$ | Can be infinite | Finite and positive |
| Conclusion | $\bar{X}_n$ converges to $\mu$ | $\sqrt{n} \, (\bar{X}_n - \mu) / \sigma$ converges to a random variable with the distribution $\mathcal{N}(0, 1)$ |
| Kind of convergence | [In probability](/dictionary/definitions/convergence-in-probability) (weak law) or with [probability](/dictionary/definitions/probability) $1$ (strong law) | [In distribution](/dictionary/definitions/convergence-in-distribution) |

## Two views of the same difference

The [standard deviation](/dictionary/definitions/standard-deviation) of the difference $\bar{X}_n - \mu$ is $\sigma / \sqrt{n}$.

- As $n$ grows, the difference $\bar{X}_n - \mu$ converges to $0$, which is the law of large numbers.
- If the difference is magnified by the factor $\sqrt{n}$, then the result, $\sqrt{n} \, (\bar{X}_n - \mu)$, has the standard deviation $\sigma$ for every $n$.
  As $n$ grows, its distribution approaches $\mathcal{N}(0, \sigma^2)$, which is the central limit theorem.

## Common mistakes

- **"With enough data, the data are normally distributed."**
  The central limit theorem is about the averages, not about the data.
  If more values are collected from a distribution that is not normal, then a histogram of the values approaches that distribution, not a [normal distribution](/dictionary/definitions/normal-distribution).
- **"The law of large numbers says how large $n$ must be."**
  The law of large numbers says only that $\bar{X}_n$ converges to $\mu$, not how quickly.
  The standard deviation $\sigma / \sqrt{n}$ says how quickly.
  To divide the typical size of the difference $\bar{X}_n - \mu$ by $10$, use $100$ times as many values.
