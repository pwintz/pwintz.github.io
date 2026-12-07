---
published: false
title: 'The probabilities of the sum of two fair dice, as the convolution of the probabilities of each die'
level: high-school
description: >-
  Each fair die shows $1$, $2$, $3$, $4$, $5$, or $6$, each with probability $1/6$, and the dice are rolled independently.
figure:
  widget: list-convolution
  params:
    fixed: true
    a: [1/6, 1/6, 1/6, 1/6, 1/6, 1/6]
    b: [1/6, 1/6, 1/6, 1/6, 1/6, 1/6]
    k: 5
  caption: |-
    The convolution of the probabilities of the faces of two dice.
is: [convolution]
values:
  convolution: '$(1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1) / 36$, for the sums $2$ through $12$'
why:
  convolution: |-
    The probability that the sum of two fair dice is $s$ is the convolution of the two lists of probabilities, because the sum is $s$ when the first die shows $j$ and the second die shows $s - j$:

    $$P(\text{sum} = s) = \sum_{j} P(\text{first} = j) \, P(\text{second} = s - j).$$

    For example, the sum $7$ has the $6$ terms $j = 1, \dots, 6$, each $(1/6)(1/6)$, so $P(\text{sum} = 7) = 6/36$.
---
