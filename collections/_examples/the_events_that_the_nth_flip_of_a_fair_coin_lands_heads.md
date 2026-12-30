---
published: false
title: 'The events $A_n$ that the $n$th flip of a fair coin lands heads'
level: undergraduate
description: >-
  Consider a fair coin that is flipped infinitely many times, such that the flips are independent.
  For each $n$, the event $A_n$ is the set of all infinite lists of heads and tails such that the $n$th entry is heads.
values:
  limsup_sets: 'The event that infinitely many flips land heads'
  liminf_sets: 'The event that only finitely many flips land tails'
why:
  limsup_sets: >-
    A list of flips is in $A_n$ for infinitely many $n$ if and only if infinitely many flips land heads.
    The probability of this event is $1$, by the second Borel–Cantelli lemma, because the events $A_n$ are independent and $\sum_n P(A_n) = \sum_n 1/2 = \infty$.
  liminf_sets: >-
    A list of flips is in $A_n$ for every $n$ large enough if and only if there is a last flip that lands tails, or no flip lands tails.
    The probability of this event is $0$, because the probability that infinitely many flips land tails is $1$.
---
