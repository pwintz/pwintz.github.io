---
title: Symbol (Logic)
term: symbol
applies_to: formal languages
levels:
  high-school:
    text: |-
      In logic, a _symbol_ is a mark, such as $x$, $0$, $+$, $<$, or $\forall$, that statements are written with.
      A symbol has no meaning of its own: the symbol $+$ means addition only once we choose to read it that way.
  undergraduate:
    context: formal languages
    text: |-
      Consider a [formal language](/dictionary/definitions/formal-language), such as a [first-order language](/dictionary/definitions/first-order-language).
      A _symbol_ of the language is an element of the fixed set of marks, called the _alphabet_, from which the [terms](/dictionary/definitions/term-logic) and [formulas](/dictionary/definitions/formula-logic) of the language are built as finite strings.
properties:
  - |-
    A symbol has no meaning until an [interpretation](/dictionary/definitions/interpretation-logic) is chosen.
  - |-
    The same symbol can name different things in different [interpretations](/dictionary/definitions/interpretation-logic).
---
### Symbols and meanings

The rules that build [terms](/dictionary/definitions/term-logic) and [formulas](/dictionary/definitions/formula-logic) from symbols use only the shapes of the symbols, not their meanings.
The meanings are chosen by an [interpretation](/dictionary/definitions/interpretation-logic).
For example, the symbol $+$ names [integer](/dictionary/definitions/integer) [addition](/dictionary/definitions/addition) in one interpretation and [matrix](/dictionary/definitions/matrix) addition in another.

### Logical and non-logical symbols

The symbols of a [first-order language](/dictionary/definitions/first-order-language) are divided into two kinds:

- _Logical symbols_, such as $\forall$, $\land$, and the variables, have the same role in every interpretation.
- _Non-logical symbols_, such as [constant symbols](/dictionary/definitions/constant-symbol), [function symbols](/dictionary/definitions/function-symbol), and [relation symbols](/dictionary/definitions/relation-symbol), have meanings that are chosen by the interpretation.
