---
published: false
title: 'An interpretation of a first-order language of arithmetic in the set $\setdef{0, 1}$, with addition and multiplication modulo $2$'
level: undergraduate
description: >-
  Consider the first-order language of arithmetic with the constant symbol $0$, the function symbols $+$ and $\times$ with two inputs each, and the relation symbol $<$ with two places.
  The interpretation has the set $\setdef{0, 1}$ as its domain of discourse, assigns $+$ and $\times$ addition and multiplication modulo $2$, and assigns $<$ the relation that holds only for the pair $(0, 1)$.
detail: |-
  $$\begin{array}{c|cc}
  +^D & 0 & 1 \\ \hline
  0 & 0 & 1 \\
  1 & 1 & 0
  \end{array}
  \qquad
  \begin{array}{c|cc}
  \times^D & 0 & 1 \\ \hline
  0 & 0 & 0 \\
  1 & 0 & 1
  \end{array}
  \qquad
  0^D = 0,
  \qquad
  <^D = \setdef{(0, 1)}$$
is: [interpretation_logic]
why:
  interpretation_logic: >-
    The interpretation in $\setdef{0, 1}$ is an interpretation of the language of arithmetic, because it chooses a nonempty domain of discourse $\setdef{0, 1}$, assigns the constant symbol $0$ an element of $\setdef{0, 1}$, assigns the function symbols $+$ and $\times$ functions $\setdef{0, 1}^2 \to \setdef{0, 1}$, and assigns the relation symbol $<$ a relation on $\setdef{0, 1}$.
---
In this interpretation, the sentence $\forall x \, \exists y \, (x < y)$ is false, because no element $y$ satisfies $1 < y$.
The same sentence is true in the [standard interpretation in the natural numbers](/dictionary/examples/the-standard-interpretation-of-arithmetic-in-the-natural-numbers).
