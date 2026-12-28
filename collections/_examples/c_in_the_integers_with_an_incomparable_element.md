---
title: '$c$, in the integers with an extra element $c$ that is comparable only to itself'
level: undergraduate
description: >-
  Consider the set $\integers \cup \setdef{c}$, where $c$ is not an integer.
  The integers have their usual order, and $c$ is comparable only to itself: $c \leq c$, but $c \leq n$ and $n \leq c$ are false for every integer $n$.
is: [minimal_element]
is_not: [minimum]
why:
  minimal_element: >-
    $c$ is a minimal element of $\integers \cup \setdef{c}$, because no integer is smaller than $c$.
    It is the only minimal element, because every integer $n$ is larger than $n - 1$.
  minimum: >-
    $c$ is not the minimum of $\integers \cup \setdef{c}$, because $c \leq 0$ is false.
---
