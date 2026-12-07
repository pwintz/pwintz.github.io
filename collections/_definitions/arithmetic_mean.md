---
title: Arithmetic Mean
term: mean
applies_to: data and functions
synonyms: [arithmetic mean, average]
levels:
  elementary:
    text: |-
      Think of a list of numbers, like test scores.
      The _mean_ of the list is the sum of all the numbers divided by how many there are.
      The mean of $2, 4, 9$ is $15 / 3 = 5$.
    figure:
      widget: mean-points
      params:
        data: [2, 4, 9]
      caption: |-
        The numbers $2, 4, 9$ as points, with their mean as a dotted line.
        Drag the points up and down.
      alt: Three points at heights 2, 4, and 9, with a dotted horizontal line at their mean, 5. The points can be dragged up and down, and the line moves to their new mean.
  high-school:
    text: |-
      Consider data $x_1, \dots, x_n$.
      The _mean_ of the data is

      $$\bar{x} = \frac{1}{n} \sum_{i=1}^n x_i.$$
    figure:
      widget: data-summary
      params:
        data: [2, 4, 9]
        show: [mean]
      caption: |-
        The calculation of the mean $\bar{x}$.
  undergraduate:
    context: calculus
    text: |-
      Consider an [integrable](/dictionary/definitions/riemann-integral) function $f : [a, b] \to \reals$, where $a < b$.
      The _mean_ (or _average value_) of $f$ on $[a, b]$ is

      $$\bar{f} = \frac{1}{b - a} \int_a^b f(x) \dx.$$
properties:
  - |-
    Let $x_1, \dots, x_n$ be nonnegative data, and let $x = (x_1, \dots, x_n)$.
    The mean of the data is the [1-norm](/dictionary/definitions/one-norm) of $x$ divided by $n$:

    $$\bar{x} = \frac{\norm{x}_1}{n}.$$
  - |-
    Let $f : [a, b] \to \reals$ be integrable, and let $x_i = a + i(b - a)/n$ for $i = 1, \dots, n$.
    The mean of the data $f(x_1), \dots, f(x_n)$ is a Riemann sum of $f$ divided by $b - a$, so it converges to the mean $\bar{f}$ of $f$ as $n \to \infty$:

    $$\lim_{n \to \infty} \frac{1}{n} \sum_{i=1}^n f(x_i) = \frac{1}{b - a} \int_a^b f(x) \dx.$$
---
There are other means, such as the [geometric mean](/dictionary/definitions/geometric-mean) $\sqrt[n]{x_1 x_2 \cdots x_n}$ and the harmonic mean.
"Mean" alone usually means the arithmetic mean.
"Average" usually also means the arithmetic mean, but in everyday use it sometimes refers to the [median](/dictionary/definitions/median) or the [mode](/dictionary/definitions/mode), as in "the average household."
In technical writing, say "mean" or "median" instead of "average."
