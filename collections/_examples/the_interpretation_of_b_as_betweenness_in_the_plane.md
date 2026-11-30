---
published: false
title: 'The interpretation of a relation symbol $B$ with three places as betweenness in the plane $\reals^2$'
level: undergraduate
description: >-
  Consider the first-order language whose only non-logical symbol is a relation symbol $B$ with three places.
  The interpretation has the plane $\reals^2$ as its domain of discourse and assigns $B$ the betweenness relation.
detail: |-
  $$B^D = \setdef{(x, y, z) \in (\reals^2)^3 \suchthat y \text{ lies on the line segment from } x \text{ to } z}$$
is: [interpretation_logic]
why:
  interpretation_logic: >-
    The betweenness interpretation is an interpretation of the language, because it chooses a nonempty domain of discourse $\reals^2$ and assigns the only symbol $B$ a relation $B^D \subseteq (\reals^2)^3$.
---
In this interpretation, the sentence $\forall x \, \forall y \, (B(x, y, x) \implies x = y)$ is true, because the only point on the [line segment](/dictionary/definitions/line-segment) from $x$ to $x$ is $x$ itself.
