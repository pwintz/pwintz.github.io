---
published: false
title: 'Being dealt a royal flush in $n$ poker hands'
level: high-school
description: >-
  A poker hand is five cards from a shuffled deck of $52$ cards, and a royal flush is the ace, king, queen, jack, and ten of the same suit.
  There are $2\,598\,960$ possible hands, and $4$ of them are royal flushes, so the probability that one hand is a royal flush is $p = 1/649\,740$.
values:
  law_of_large_numbers: 'The fraction of the $n$ hands that are royal flushes approaches $1/649\,740$'
  law_of_truly_large_numbers: 'The probability of at least one royal flush, $1 - (1 - p)^n$, approaches $1$'
why:
  law_of_large_numbers: >-
    Count each hand as $1$ if it is a royal flush and as $0$ otherwise.
    Then, the fraction of the hands that are royal flushes is the average of the $n$ numbers, and the expected value of each number is $1/649\,740$.
  law_of_truly_large_numbers: >-
    A royal flush is very unlikely in one hand, but the probability that none of the $n$ hands is a royal flush, $(1 - p)^n$, approaches $0$ as $n$ grows.
    For example, in one million hands, the probability of at least one royal flush is about $0.785$.
---
### One in $649\,740$

A probability of $1/649\,740$ does not mean that $649\,740$ hands are certain to include a royal flush.
The [expected](/dictionary/definitions/expected-value) number of royal flushes in $649\,740$ hands is $1$, but the probability of at least one royal flush is about $0.632$.
