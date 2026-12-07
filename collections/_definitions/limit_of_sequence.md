---
published: false
title: Limit of a Sequence
term: limit
applies_to: sequences
levels:
  elementary:
    text: |-
      Think of a list of numbers that goes on forever.
      The _limit_ of the list is the number that the list gets closer and closer to.
      The limit of $1, \frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$ is $0$, even though $0$ is not in the list.
  high-school:
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) of numbers $a_1, a_2, a_3, \dots$ The _limit_ of the sequence is the number $L$ that its terms $a_n$ approach as $n$ grows.
    figure:
      widget: sequence-limit
      params:
        sequence: one_over_n
        epsilon: 0.2
      caption: |-
        The terms of a sequence, its limit $L$, and the numbers within $\varepsilon$ of $L$.
  undergraduate:
    text: |-
      Consider a sequence $(a_n)$ of [real numbers](/dictionary/definitions/real-number) and a number $L$.
      The number $L$ is the _limit_ of $(a_n)$ if for every $\varepsilon > 0$ there exists $N$ such that

      $$\abs{a_n - L} < \varepsilon \quad \text{for all } n \geq N.$$
    figure:
      widget: sequence-limit
      params:
        sequence: one_over_n
        epsilon: 0.2
      caption: |-
        The terms of a sequence, its limit $L$, and the numbers within $\varepsilon$ of $L$.
---
