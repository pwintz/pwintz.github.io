---
published: false
title: 'The interpretation of a function symbol $m$ with one input as $x + 1$ in the natural numbers $\nats$'
level: undergraduate
description: >-
  Consider the first-order language whose only non-logical symbol is a function symbol $m$ with one input.
  The interpretation has the natural numbers $\nats$ as its domain of discourse and assigns $m$ the function that adds $1$.
detail: |-
  $$m^D(x) = x + 1$$
is: [interpretation_logic]
why:
  interpretation_logic: >-
    The interpretation of $m$ as $x + 1$ is an interpretation of the language, because it chooses a nonempty domain of discourse $\nats$ and assigns the only symbol $m$ a function $m^D : \nats \to \nats$.
---
In this interpretation, the sentence $\forall x \, (m(m(x)) = x)$ is false, because $m^D(m^D(0)) = 2$.
