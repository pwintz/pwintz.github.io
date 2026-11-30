---
published: false
title: 'The interpretation of a relation symbol $B$ with three places as $x + y = z$ in the real numbers $\reals$'
level: undergraduate
description: >-
  Consider the first-order language whose only non-logical symbol is a relation symbol $B$ with three places.
  The interpretation has the real numbers $\reals$ as its domain of discourse and assigns $B$ the relation of triples $(x, y, z)$ such that $x + y = z$.
detail: |-
  $$B^D = \setdef{(x, y, z) \in \reals^3 \suchthat x + y = z}$$
is: [interpretation_logic]
why:
  interpretation_logic: >-
    The interpretation of $B$ as $x + y = z$ is an interpretation of the language, because it chooses a nonempty domain of discourse $\reals$ and assigns the only symbol $B$ a relation $B^D \subseteq \reals^3$.
---
In this interpretation, the sentence $\forall x \, \forall y \, (B(x, y, x) \implies x = y)$ is false, because $B(1, 0, 1)$ is true, since $1 + 0 = 1$, but $1 \neq 0$.
The same sentence is true in the [betweenness interpretation in the plane](/dictionary/examples/the-interpretation-of-b-as-betweenness-in-the-plane).
