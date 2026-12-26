---
title: Binomial Distribution
term: binomial distribution
applies_to: discrete random variables
levels:
  high-school:
    text: |-
      Consider $n$ independent trials, each of which succeeds with [probability](/dictionary/definitions/probability) $p$.
      The number $X$ of successes has a _binomial distribution_ with parameters $n$ and $p$:

      $$P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k} \quad \text{for } k = 0, 1, \dots, n.$$
    figure:
      widget: discrete-distribution
      params:
        dist: binomial
        n: 10
        p: 0.3
        k: 3
      caption: |-
        The probabilities $P(X = k)$ of a binomial distribution. Click a bar to choose $k$.
properties:
  - |-
    A binomial random variable is the sum of $n$ independent [Bernoulli](/dictionary/definitions/bernoulli-distribution) [random variables](/dictionary/definitions/random-variable), so it has [mean](/dictionary/definitions/expected-value) $n p$ and [variance](/dictionary/definitions/variance) $n p (1 - p)$.
  - |-
    For large $n$, the binomial distribution is approximately [normal](/dictionary/definitions/normal-distribution), and for large $n$ and small $p$, the binomial distribution is approximately [Poisson](/dictionary/definitions/poisson-distribution) with mean $n p$.
---
### Derivation of the Mean

Consider a binomial [random variable](/dictionary/definitions/random-variable) $X$ with [parameters](/dictionary/definitions/parameter-of-distribution) $n$ and $p$, the number of successes in $n$ [independent](/dictionary/definitions/statistical-independence) trials.
Write $X = X_1 + \cdots + X_n$, where $X_i$ is $1$ if the $i$-th trial succeeds and $0$ if it fails.
Each $X_i$ is $1$ with probability $p$, so its [expected value](/dictionary/definitions/expected-value) is $\mathbb{E}[X_i] = p$.
Expected values add, so

$$\mathbb{E}[X] = \mathbb{E}[X_1] + \cdots + \mathbb{E}[X_n] = n p.$$

### Derivation of the Variance

Each $X_i$ is $0$ or $1$, so $X_i^2 = X_i$, and the [variance](/dictionary/definitions/variance) of $X_i$ is

$$\operatorname{Var}(X_i) = \mathbb{E}[X_i^2] - \bigl(\mathbb{E}[X_i]\bigr)^2 = p - p^2 = p (1 - p).$$

The trials are independent, so the variances add:

$$\operatorname{Var}(X) = \operatorname{Var}(X_1) + \cdots + \operatorname{Var}(X_n) = n p (1 - p).$$
