---
published: false
title: 'Drawing two marbles without replacement from a bag of $2$ red and $3$ blue marbles'
level: high-school
description: >-
  Two marbles are drawn, one after the other, from a bag that holds $2$ red marbles and $3$ blue marbles, without putting the first marble back.
  $R_1$ and $B_1$ are the events that the first marble is red and blue, and $R_2$ and $B_2$ are the events that the second marble is red and blue.
figure:
  widget: probability-tree
  params:
    tree:
      - event: R_1
        p: 2/5
        children:
          - { event: R_2, p: 1/4 }
          - { event: B_2, p: 3/4 }
      - event: B_1
        p: 3/5
        children:
          - { event: R_2, p: 2/4 }
          - { event: B_2, p: 2/4 }
    queries:
      - { find: [R_2] }
      - { find: [R_1], given: [R_2] }
  caption: |-
    A probability tree for drawing two marbles without replacement from a bag of $2$ red and $3$ blue marbles.
    Choose a probability to calculate, or click a leaf.
  alt: A tree that splits into a red first marble with probability 2/5 and a blue first marble with probability 3/5, and then each branch splits into a red or blue second marble.
values:
  conditional_probability: '$P(R_2 \mid R_1) = 1/4$'
why:
  conditional_probability: >-
    The conditional probability that the second marble is red, given that the first marble is red, is $1/4$, because after a red marble is drawn, the bag holds $1$ red marble and $3$ blue marbles.
    Without the condition, the probability that the second marble is red is $P(R_2) = 2/5$, the same as for the first marble.
---
