---
published: false
title: 'The standard interpretation of a first-order language of arithmetic in the natural numbers $\nats$'
level: undergraduate
description: >-
  Consider the first-order language of arithmetic with the constant symbol $0$, the function symbols $+$ and $\times$ with two inputs each, and the relation symbol $<$ with two places.
  The standard interpretation has the natural numbers $\nats = \setdef{0, 1, 2, \dots}$ as its domain of discourse and assigns each symbol its usual meaning.
detail: |-
  $$\begin{array}{ll}
  0^D = \text{the number zero}, & +^D = \text{addition}, \\
  \times^D = \text{multiplication}, & <^D = \setdef{(x, y) \in \nats^2 \suchthat x \text{ is less than } y}
  \end{array}$$
is: [interpretation_logic]
why:
  interpretation_logic: >-
    The standard interpretation in $\nats$ is an interpretation of the language of arithmetic, because it chooses a nonempty domain of discourse $\nats$, assigns the constant symbol $0$ an element of $\nats$, assigns the function symbols $+$ and $\times$ functions $\nats^2 \to \nats$, and assigns the relation symbol $<$ a relation on $\nats$.
---
In this interpretation, the sentence $\forall x \, \exists y \, (x < y)$ is true, because every natural number has a larger natural number.
