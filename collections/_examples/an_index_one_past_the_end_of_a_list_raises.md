---
published: false
title: 'In Python, an index one past the end of a list raises `IndexError`'
level: high-school
is: [
  exception,
  bug
]
is_not: [error]
why:
  exception: >-
    The `IndexError` raised by an index one past the end of a list is an exception, because the error is a signal that the program raises when something unusual happens, so that another part of the program can handle it.
  error: >-
    The `IndexError` raised by an index one past the end of a list is not an error in the sense of a difference between an estimate and a true value, even though Python calls it an error: it is an exception.
  bug: >-
    The `IndexError` raised by an index one past the end of a list reveals a bug, because an index one past the end comes from an off-by-one mistake in the code.
---
