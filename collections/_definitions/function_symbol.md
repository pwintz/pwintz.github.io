---
title: Function Symbol
term: function symbol
applies_to: first-order languages
synonyms: [operation symbol]
levels:
  undergraduate:
    context: first-order logic
    text: |-
      Consider a [first-order language](/dictionary/definitions/first-order-language).
      A _function symbol_ of the language is a symbol, such as $+$ in arithmetic or $m$ for "the mother of" in a language about people, together with a number $n \geq 1$ of inputs, that combines $n$ [terms](/dictionary/definitions/term-logic) $t_1, \dots, t_n$ into a new term $f(t_1, \dots, t_n)$.
      An [interpretation](/dictionary/definitions/interpretation-logic) of the language assigns each function symbol $f$ with $n$ inputs a [function](/dictionary/definitions/function) $f^D : D^n \to D$ on the [domain of discourse](/dictionary/definitions/domain-of-discourse) $D$.
properties:
  - |-
    A function symbol applied to terms gives a term, which names an [object](/dictionary/definitions/object-logic), not a [formula](/dictionary/definitions/formula-logic): $x + 1$ is a term.
  - |-
    A function symbol with two inputs is often written between its inputs, as in $x + y$ instead of $+(x, y)$.
  - |-
    The same function symbol can name different functions in different interpretations: $+$ names addition of numbers when the [domain of discourse](/dictionary/definitions/domain-of-discourse) is the set of [real numbers](/dictionary/definitions/real-number), and addition of matrices when the domain of discourse is a set of matrices.
  - |-
    A [constant symbol](/dictionary/definitions/constant-symbol) behaves like a function symbol with no inputs.
---
