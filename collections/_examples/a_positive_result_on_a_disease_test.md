---
published: false
title: 'A positive result on a test for a disease that $1\%$ of people have, where the test detects $95\%$ of cases and $5\%$ of healthy people test positive'
level: high-school
description: >-
  $D$ is the event that a person chosen at random has the disease, and $T$ is the event that the person tests positive.
  So $P(D) = 0.01$, $P(T \mid D) = 0.95$, and $P(T \mid D^c) = 0.05$.
figure:
  widget: probability-tree
  params:
    tree:
      - event: D
        p: 0.01
        children:
          - { event: T, p: 0.95 }
          - { event: T^c, p: 0.05 }
      - event: D^c
        p: 0.99
        children:
          - { event: T, p: 0.05 }
          - { event: T^c, p: 0.95 }
    queries:
      - { find: [D], given: [T] }
      - { find: [T] }
  caption: |-
    A probability tree for a test for a disease, where $D$ is having the disease and $T$ is testing positive.
    Choose a probability to calculate, or click a leaf.
  alt: A tree that splits into having the disease with probability 0.01 and not having it with probability 0.99, and then each branch splits into testing positive or negative.
values:
  conditional_probability: '$P(D \mid T) \approx 0.16$'
why:
  conditional_probability: |-
    The conditional probability that a person who tests positive has the disease is about $0.16$.
    The positive tests come from the people who have the disease ($(0.01)(0.95) = 0.0095$) and from the healthy people who test positive ($(0.99)(0.05) = 0.0495$), so

    $$P(D \mid T) = \frac{0.0095}{0.0095 + 0.0495} = \frac{0.0095}{0.059} \approx 0.16.$$

    The probability is low because healthy people are so much more common than sick people that their false positives outnumber the true positives.
---
