---
published: false
title: Central Limit Theorem
term: central limit theorem
applies_to: averages of random variables
synonyms: [CLT]
levels:
  high-school:
    text: |-
      Consider a random experiment whose result is a number, such as the roll of a die, and let $\mu$ be the [expected value](/dictionary/definitions/expected-value) and $\sigma$ the [standard deviation](/dictionary/definitions/standard-deviation) of the result.
      Repeat the experiment $n$ times, such that the results do not affect each other, and let $\bar{X}_n$ be the [average](/dictionary/definitions/arithmetic-mean) of the $n$ results.
      The _central limit theorem_ is the theorem that, if $n$ is large, then $\bar{X}_n$ has approximately a [normal distribution](/dictionary/definitions/normal-distribution) with mean $\mu$ and standard deviation $\sigma / \sqrt{n}$, even if a single result does not have a normal distribution.
    caveat: |-
      How large $n$ must be depends on the distribution of the results.
      If the [standard deviation](/dictionary/definitions/standard-deviation) $\sigma$ is infinite, then the theorem does not apply.
  undergraduate:
    context: random variables with the same distribution
    text: |-
      Consider [independent](/dictionary/definitions/statistical-independence) [random variables](/dictionary/definitions/random-variable) $X_1, X_2, \dots$ that all have the same [probability distribution](/dictionary/definitions/probability-distribution), with [expected value](/dictionary/definitions/expected-value) $\mu$ and finite [variance](/dictionary/definitions/variance) $\sigma^2 > 0$, and let $\bar{X}_n$ be the average of $X_1, \dots, X_n$.
      The _central limit theorem_ is the theorem that, for every $z \in \reals$,

      $$\lim_{n \to \infty} P\left(\frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} \leq z\right) = \Phi(z),$$

      where $\Phi$ is the [cumulative distribution function](/dictionary/definitions/cumulative-distribution-function) of the [normal distribution](/dictionary/definitions/normal-distribution) $\mathcal{N}(0, 1)$.
      That is, the standardized average $(\bar{X}_n - \mu) / (\sigma / \sqrt{n})$ [converges in distribution](/dictionary/definitions/convergence-in-distribution) to a random variable with the distribution $\mathcal{N}(0, 1)$.
  graduate:
    context: random variables with different distributions
    text: |-
      Consider [independent](/dictionary/definitions/statistical-independence) [random variables](/dictionary/definitions/random-variable) $X_1, X_2, \dots$ such that each $X_i$ has an [expected value](/dictionary/definitions/expected-value) $\mu_i$ and a finite [variance](/dictionary/definitions/variance) $\sigma_i^2 > 0$, and let $s_n^2 = \sigma_1^2 + \dots + \sigma_n^2$.
      The _central limit theorem_ is the theorem that if, for every $\varepsilon > 0$,

      $$\lim_{n \to \infty} \frac{1}{s_n^2} \sum_{i = 1}^{n} \mathbb{E}\bigl[(X_i - \mu_i)^2 \, \mathbf{1}_{\setdef{\abs{X_i - \mu_i} > \varepsilon s_n}}\bigr] = 0,$$

      then the standardized sum

      $$\frac{1}{s_n} \sum_{i = 1}^{n} (X_i - \mu_i)$$

      [converges in distribution](/dictionary/definitions/convergence-in-distribution) to a random variable with the [normal distribution](/dictionary/definitions/normal-distribution) $\mathcal{N}(0, 1)$.
      Here, $\mathbf{1}_A$ is the [indicator function](/dictionary/definitions/indicator-function) of the event $A$.
properties:
  - |-
    If $n$ is large, then the sum $X_1 + \dots + X_n$ has approximately the distribution $\mathcal{N}(n \mu, n \sigma^2)$.
  - |-
    If each $X_i$ has a [normal distribution](/dictionary/definitions/normal-distribution), then $\bar{X}_n$ has exactly the distribution $\mathcal{N}(\mu, \sigma^2 / n)$ for every $n$.
  - |-
    If $n$ is large, then the [probability](/dictionary/definitions/probability) that $\bar{X}_n$ is within $1.96 \sigma / \sqrt{n}$ of $\mu$ is about $95\%$.
---
### The average becomes normal, not the data

The central limit theorem is about the distribution of the average $\bar{X}_n$, not about the distribution of the results $X_1, \dots, X_n$.
As $n$ grows, a histogram of the results approaches the distribution of one result, which might not be normal.
To see the [normal distribution](/dictionary/definitions/normal-distribution), compute the average of $n$ results, repeat this calculation many times, and make a histogram of the averages.
See [this example](/dictionary/examples/rolling-a-fair-die-repeatedly).

### How large $n$ must be

The central limit theorem does not say how large $n$ must be.
The rule that $n \geq 30$ is large enough is only a rule of thumb, and is wrong for very skewed distributions.

If $\rho = \mathbb{E}[\abs{X_1 - \mu}^3]$ is finite, then, for every $z$ and every $n$, the [probability](/dictionary/definitions/probability) in the undergraduate definition is within

$$\frac{C \rho}{\sigma^3 \sqrt{n}}$$

of $\Phi(z)$, where $C$ is a constant that does not depend on the distribution.
This theorem is called the _Berry–Esseen theorem_.

### Lindeberg's condition

The condition in the graduate level is called _Lindeberg's condition_.
It says that no single $X_i$ contributes a large part of the variation in the sum.
If the [random variables](/dictionary/definitions/random-variable) $X_i$ all have the same distribution, then the condition holds, and the graduate definition is the same as the undergraduate definition.

### Infinite variance

If the [variance](/dictionary/definitions/variance) is infinite, then $\bar{X}_n$ might not be approximately normal, even if $n$ is large and the [law of large numbers](/dictionary/definitions/law-of-large-numbers) applies.
See [this example](/dictionary/examples/averages-of-independent-values-from-a-pareto-distribution).
