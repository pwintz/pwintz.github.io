---
published: false
title: Law of Large Numbers
term: law of large numbers
applies_to: averages of random variables
synonyms: [LLN, weak law of large numbers, strong law of large numbers]
levels:
  high-school:
    text: |-
      Consider a random experiment whose result is a number, such as the roll of a die, and let $\mu$ be the [expected value](/dictionary/definitions/expected-value) of the result.
      Repeat the experiment $n$ times, such that the results do not affect each other, and let $\bar{X}_n$ be the [average](/dictionary/definitions/arithmetic-mean) of the $n$ results.
      The _law of large numbers_ is the theorem that, for every distance $\varepsilon > 0$, the [probability](/dictionary/definitions/probability) that $\bar{X}_n$ is within $\varepsilon$ of $\mu$ approaches $1$ as $n$ grows:

      $$P(\abs{\bar{X}_n - \mu} \leq \varepsilon) \to 1 \quad \text{as } n \to \infty.$$
  undergraduate:
    context: weak law
    text: |-
      Consider [independent](/dictionary/definitions/statistical-independence) [random variables](/dictionary/definitions/random-variable) $X_1, X_2, \dots$ that all have the same [probability distribution](/dictionary/definitions/probability-distribution), with a finite [expected value](/dictionary/definitions/expected-value) $\mu$, and let

      $$\bar{X}_n = \frac{X_1 + X_2 + \dots + X_n}{n}.$$

      The _law of large numbers_ is the theorem that $\bar{X}_n$ [converges in probability](/dictionary/definitions/convergence-in-probability) to $\mu$.
      That is, for every $\varepsilon > 0$,

      $$\lim_{n \to \infty} P(\abs{\bar{X}_n - \mu} > \varepsilon) = 0.$$
  graduate:
    context: strong law
    text: |-
      Consider [independent](/dictionary/definitions/statistical-independence) [random variables](/dictionary/definitions/random-variable) $X_1, X_2, \dots$ that all have the same [probability distribution](/dictionary/definitions/probability-distribution), with a finite [expected value](/dictionary/definitions/expected-value) $\mu$, and let $\bar{X}_n$ be the average of $X_1, \dots, X_n$.
      The _law of large numbers_ is the theorem that $\bar{X}_n$ converges to $\mu$ with [probability](/dictionary/definitions/probability) $1$.
      That is,

      $$P\Bigl(\lim_{n \to \infty} \bar{X}_n = \mu\Bigr) = 1.$$
properties:
  - |-
    If an [event](/dictionary/definitions/event) has [probability](/dictionary/definitions/probability) $p$ in each of a sequence of [independent](/dictionary/definitions/statistical-independence) trials, then, with probability $1$, the fraction of the first $n$ trials in which the event occurs converges to $p$ as $n \to \infty$.
  - |-
    If the [random variables](/dictionary/definitions/random-variable) $X_i$ have a finite [standard deviation](/dictionary/definitions/standard-deviation) $\sigma$, then the standard deviation of $\bar{X}_n$ is $\sigma / \sqrt{n}$.
  - |-
    If the [random variables](/dictionary/definitions/random-variable) $X_i$ have a finite [variance](/dictionary/definitions/variance) $\sigma^2$, then, for every $\varepsilon > 0$,

    $$P(\abs{\bar{X}_n - \mu} \geq \varepsilon) \leq \frac{\sigma^2}{n \varepsilon^2}.$$
---
### Weak law and strong law

The undergraduate level states the _weak law of large numbers_, and the graduate level states the _strong law of large numbers_.
The weak law says that, for each large $n$, the average $\bar{X}_n$ is probably close to $\mu$.
The strong law says that the whole sequence of averages $\bar{X}_1, \bar{X}_2, \dots$ converges to $\mu$ with [probability](/dictionary/definitions/probability) $1$.
The strong law implies the weak law, because convergence with probability $1$ implies [convergence in probability](/dictionary/definitions/convergence-in-probability).

### Later results do not make up for earlier results

The law of large numbers does not say that a run of low results makes high results more likely.
For example, if the first ten rolls of a fair die are all ones, then the probability that the next roll is a six is still $1/6$.
As $n$ grows, the first ten rolls have less and less effect on the average, because their sum is divided by $n$, not because later rolls make up for them.
The mistaken belief that later results make up for earlier results is called the _gambler's fallacy_.

The law is about the average, not about the sum $X_1 + \dots + X_n$.
If the [standard deviation](/dictionary/definitions/standard-deviation) $\sigma$ is finite and positive, then the standard deviation of the sum is $\sigma \sqrt{n}$, so the sum tends to get farther from $n \mu$ as $n$ grows.

### Distributions without an expected value

If the [random variables](/dictionary/definitions/random-variable) $X_i$ have no [expected value](/dictionary/definitions/expected-value), then their averages might not converge to a number.
See [this example](/dictionary/examples/averages-of-independent-values-from-a-cauchy-distribution).
