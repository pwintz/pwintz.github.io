---
title: Relation Symbol
term: relation symbol
applies_to: first-order languages
synonyms: [predicate symbol]
levels:
  undergraduate:
    context: first-order logic
    text: |-
      Consider a [first-order language](/dictionary/definitions/first-order-language).
      A _relation symbol_ of the language is a symbol, such as $<$ in arithmetic or $B$ for "is between" in geometry, together with a number $n \geq 1$ of places, that combines $n$ [terms](/dictionary/definitions/term-logic) $t_1, \dots, t_n$ into a [formula](/dictionary/definitions/formula-logic) $R(t_1, \dots, t_n)$.
      An [interpretation](/dictionary/definitions/interpretation-logic) of the language assigns each relation symbol $R$ with $n$ places a [relation](/dictionary/definitions/relation) $R^D \subseteq D^n$ on the [domain of discourse](/dictionary/definitions/domain-of-discourse) $D$.
properties:
  - |-
    A relation symbol applied to terms gives a formula, which is true or false once its variables are given values, not a term: $<$ is relation symbol (interpreted to mean "less than"), so it produces a formula, such as $x < 1$.
  - |-
    A relation symbol with two places is often written between its inputs, as in $x < y$ instead of $<(x, y)$.
  - |-
    The formula $R(t_1, \dots, t_n)$ is true under an interpretation if and only if the objects named by $t_1, \dots, t_n$, in order, form an element of $R^D$.
  - |-
    Most [first-order languages](/dictionary/definitions/first-order-language) include the equality symbol $=$, which every interpretation assigns the equality relation on $D$.
---
