---
title: 'A relation symbol $B$ with three places'
level: undergraduate
description: >-
  Consider a first-order language with a relation symbol $B$ with three places, so that $B(x, y, z)$ is a formula for all terms $x$, $y$, and $z$.
is: [relation_symbol]
is_not: [
  relation,
  function_symbol
]
why:
  relation_symbol: >-
    The symbol $B$ is a relation symbol with three places, because $B$ combines three terms $x$, $y$, and $z$ into the formula $B(x, y, z)$.
  relation: |-
    The symbol $B$ is not a relation, because $B$ is a symbol of the language, and a relation is a set of tuples of objects.
    The symbol $B$ has no meaning until an interpretation is chosen, and different interpretations assign $B$ different relations.
    An interpretation with the plane $\reals^2$ as its domain of discourse can assign $B$ the betweenness relation

    $$B^D = \setdef{(x, y, z) \in (\reals^2)^3 \suchthat y \text{ lies on the line segment from } x \text{ to } z}.$$

    An interpretation with $\reals$ as its domain of discourse can assign $B$ the relation

    $$B^D = \setdef{(x, y, z) \in \reals^3 \suchthat x + y = z}.$$
  function_symbol: >-
    The symbol $B$ is not a function symbol, because $B(x, y, z)$ is a formula, not a term.
---
Tarski's axioms for plane geometry use a [relation symbol](/dictionary/definitions/relation-symbol) $B$ with three places, where $B(x, y, z)$ is intended to be read "$y$ is between $x$ and $z$."
The intended reading is a choice of interpretation, not part of the symbol $B$.
