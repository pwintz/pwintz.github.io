---
title: 'In Python, opening a file that does not exist raises `FileNotFoundError`'
level: high-school
is: [exception]
is_not: [
  bug,
  error
]
why:
  exception: >-
    The `FileNotFoundError` raised by opening a file that does not exist is an exception, because the error is a signal that the program raises when something unusual happens, so that another part of the program can handle it.
  bug: >-
    The `FileNotFoundError` is not a bug, because a missing file is an expected condition, not a mistake in the code.
  error: >-
    The `FileNotFoundError` raised by opening a file that does not exist is not an error in the sense of a difference between an estimate and a true value, even though Python calls it an error: it is an exception.
---
