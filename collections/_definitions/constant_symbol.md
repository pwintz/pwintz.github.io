---
title: Constant Symbol
term: constant symbol
applies_to: first-order languages
synonyms: [constant, individual constant]
levels:
  undergraduate:
    context: first-order logic
    text: |-
      Consider a [first-order language](/dictionary/definitions/first-order-language).
      A _constant symbol_ of the language is a symbol, such as $0$ or $e$, that names one fixed [object](/dictionary/definitions/object-logic).
      An [interpretation](/dictionary/definitions/interpretation-logic) of the language assigns each constant symbol $c$ an element $c^D$ of the [domain of discourse](/dictionary/definitions/domain-of-discourse) $D$.
properties:
  - |-
    Every constant symbol is a [term](/dictionary/definitions/term-logic).
  - |-
    A constant symbol, unlike a variable, cannot be bound by a [quantifier](/dictionary/definitions/quantifier): $\forall x \, (x + 0 = x)$ quantifies over the variable $x$, and $0$ names the same object for every $x$.
  - |-
    The same constant symbol can name different objects in different interpretations: the symbol $0$ names the number zero when the [domain of discourse](/dictionary/definitions/domain-of-discourse) is the set of [real numbers](/dictionary/definitions/real-number), and the zero matrix when the domain of discourse is a set of matrices.
  - |-
    A constant symbol behaves like a [function symbol](/dictionary/definitions/function-symbol) with no inputs.
---
