---
published: false
title: 'A for-loop that unintentionally skips the last element of a list'
level: high-school
detail: |-
  This Python code is meant to add up all of the scores, but `range(len(scores) - 1)` stops one index early, so `total` is $90 + 75 = 165$ instead of $247$:

  ```python
  scores = [90, 75, 82]
  total = 0
  for i in range(len(scores) - 1):
      total += scores[i]
  ```
is: [bug]
is_not: [
  exception,
  error
]
why:
  bug: >-
    A for-loop that skips the last element of a list has a bug, because the loop does not do what was intended: the loop stops one element early, so the result is wrong.
  exception: >-
    A for-loop that skips the last element of a list raises no exception, because every index that the loop uses is a valid index of the list, which makes the bug harder to find.
  error: >-
    A for-loop that skips the last element of a list is not an error in the sense of a difference between an estimate and a true value: the loop has a bug, and the difference $247 - 165 = 82$ between the intended total and the computed total is a consequence of the bug.
---
