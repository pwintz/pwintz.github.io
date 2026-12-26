---
title: Geometric Distribution
term: geometric distribution
applies_to: random variables
levels:
  high-school:
    text: |-
      Consider a sequence of independent trials, each of which succeeds with [probability](/dictionary/definitions/probability) $p$.
      The number $N$ of trials up to and including the first success has a _geometric distribution_ with parameter $p$:

      $$P(N = k) = (1 - p)^{k - 1} p \quad \text{for } k = 1, 2, 3, \dots.$$
    figure:
      widget: discrete-distribution
      params:
        dist: geometric
        p: 0.3
        k: 3
      caption: |-
        The probabilities $P(N = k)$ of a geometric distribution. Click a bar to choose $k$.
properties:
  - |-
    A geometric [random variable](/dictionary/definitions/random-variable) with parameter $p$ has [mean](/dictionary/definitions/expected-value) $1 / p$ and [variance](/dictionary/definitions/variance) $(1 - p) / p^2$.
  - |-
    Some authors instead count the failures before the first success, which takes values $0, 1, 2, \dots$ and has mean $(1 - p) / p$ and the same variance.
  - |-
    The geometric distribution is memoryless: $P(N > j + k \mid N > j) = P(N > k)$.
  - |-
    The geometric distribution is the discrete counterpart of the [exponential distribution](/dictionary/definitions/exponential-distribution).

---
### Derivation of the Mean

Consider a geometric [random variable](/dictionary/definitions/random-variable) $N$ with [parameter](/dictionary/definitions/parameter-of-distribution) $p$, the number of trials up to and including the first success.
With probability $p$, the first trial succeeds, and $N = 1$.
Otherwise, the trials start over after one failed trial, so $N = 1 + N^{\prime}$, where $N^{\prime}$, the number of the remaining trials up to the first success, has the same geometric distribution as $N$.
So the [expected value](/dictionary/definitions/expected-value) of $N$ satisfies

$$\mathbb{E}[N] = p (1) + (1 - p) \bigl(1 + \mathbb{E}[N]\bigr) = 1 + (1 - p) \, \mathbb{E}[N],$$

and solving for $\mathbb{E}[N]$ gives $p \, \mathbb{E}[N] = 1$, so $\mathbb{E}[N] = 1 / p$.

### Derivation of the Variance

The same argument for $N^2$ gives

$$\mathbb{E}[N^2] = p (1) + (1 - p) \, \mathbb{E}\bigl[(1 + N)^2\bigr] = 1 + (1 - p) \bigl(2 \, \mathbb{E}[N] + \mathbb{E}[N^2]\bigr).$$

With $\mathbb{E}[N] = 1 / p$, solving for $\mathbb{E}[N^2]$ gives $p \, \mathbb{E}[N^2] = 1 + 2 (1 - p) / p$, so $\mathbb{E}[N^2] = (2 - p) / p^2$.
The [variance](/dictionary/definitions/variance) of $N$ is

$$\operatorname{Var}(N) = \mathbb{E}[N^2] - \bigl(\mathbb{E}[N]\bigr)^2 = \frac{2 - p}{p^2} - \frac{1}{p^2} = \frac{1 - p}{p^2}.$$
