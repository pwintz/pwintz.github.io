---
published: false
title: 'The interpretation of a function symbol $m$ with one input as $-x$ in the integers $\integers$'
level: undergraduate
description: >-
  Consider the first-order language whose only non-logical symbol is a function symbol $m$ with one input.
  The interpretation has the integers $\integers$ as its domain of discourse and assigns $m$ the function that changes the sign.
detail: |-
  $$m^D(x) = -x$$
is: [interpretation_logic]
why:
  interpretation_logic: >-
    The interpretation of $m$ as $-x$ is an interpretation of the language, because it chooses a nonempty domain of discourse $\integers$ and assigns the only symbol $m$ a function $m^D : \integers \to \integers$.
---
In this interpretation, the sentence $\forall x \, (m(m(x)) = x)$ is true, because $-(-x) = x$ for every [integer](/dictionary/definitions/integer) $x$.
The same sentence is false in the [interpretation of $m$ as $x + 1$ in the natural numbers](/dictionary/examples/the-interpretation-of-m-as-x-plus-1-in-the-natural-numbers).
