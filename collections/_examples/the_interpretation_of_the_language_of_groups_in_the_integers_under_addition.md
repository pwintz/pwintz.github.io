---
published: false
title: 'The interpretation of the first-order language of groups in the integers $\integers$ under addition'
level: undergraduate
description: >-
  Consider the first-order language of groups with the constant symbol $e$, the function symbol $\cdot$ with two inputs, and the function symbol ${}^{-1}$ with one input.
  The interpretation has the integers $\integers$ as its domain of discourse and assigns $e$ the number $0$, $\cdot$ addition, and ${}^{-1}$ the function that changes the sign.
detail: |-
  $$e^D = 0, \qquad x \cdot^D y = x + y, \qquad (x^{-1})^D = -x$$
is: [interpretation_logic]
why:
  interpretation_logic: >-
    The interpretation in $\integers$ under addition is an interpretation of the language of groups, because it chooses a nonempty domain of discourse $\integers$, assigns the constant symbol $e$ an element of $\integers$, and assigns the function symbols $\cdot$ and ${}^{-1}$ functions $\integers^2 \to \integers$ and $\integers \to \integers$.
---
In this interpretation, the sentence $\forall x \, (x \cdot e = x)$ says that $x + 0 = x$ for every [integer](/dictionary/definitions/integer) $x$, which is true.
