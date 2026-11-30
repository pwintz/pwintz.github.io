---
published: false
title: 'A function symbol $m$ with one input'
level: undergraduate
description: >-
  Consider a first-order language with a function symbol $m$ with one input and a relation symbol $P$ with two places, so that $m(x)$ is a term and $P(x, y)$ is a formula for all terms $x$ and $y$.
is: [function_symbol]
is_not: [
  function,
  relation_symbol
]
why:
  function_symbol: >-
    The symbol $m$ is a function symbol with one input, because $m$ combines a term $x$ into the term $m(x)$.
    Applying $m$ twice gives the term $m(m(x))$.
  function: |-
    The symbol $m$ is not a function, because $m$ is a symbol of the language, and a function is a rule that assigns each input one output.
    The symbol $m$ has no meaning until an interpretation is chosen, and different interpretations assign $m$ different functions.
    An interpretation with the natural numbers $\nats$ as its domain of discourse can assign $m$ the function

    $$m^D(x) = x + 1,$$

    and an interpretation with the integers $\integers$ as its domain of discourse can assign $m$ the function

    $$m^D(x) = -x.$$
  relation_symbol: >-
    The symbol $m$ is not a relation symbol, because $m(x)$ is a term, not a formula.
    In contrast, the relation symbol $P$ gives the formula $P(m(x), x)$.
---
