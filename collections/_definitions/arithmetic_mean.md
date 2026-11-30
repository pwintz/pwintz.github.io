---
title: Arithmetic Mean
term: mean
applies_to: data
synonyms: [arithmetic mean, average]
levels:
  elementary:
    text: |-
      Think of a list of numbers, like test scores.
      The _mean_ of the list is the sum of all the numbers divided by how many there are.
      The mean of $2, 4, 9$ is $15 / 3 = 5$.
  high-school:
    text: |-
      Consider data $x_1, \dots, x_n$.
      The _mean_ of the data is

      $$\bar{x} = \frac{1}{n} \sum_{i=1}^n x_i.$$
  undergraduate:
    context: probability
    text: |-
      Consider data $x_1, \dots, x_n$, and a random variable $X$ that takes each of the values $x_1, \dots, x_n$ with probability $1/n$ (counting repeated values once per repetition).
      The _mean_ of the data is the [expected value](/dictionary/definitions/expected-value) of $X$:

      $$\bar{x} = \mathbb{E}[X] = \sum_{i=1}^n x_i \, \frac{1}{n}.$$
---
There are other means, such as the [geometric mean](/dictionary/definitions/geometric-mean) $\sqrt[n]{x_1 x_2 \cdots x_n}$ and the harmonic mean.
"Mean" alone usually means the arithmetic mean.
