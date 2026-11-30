---
title: First-Order Language
term: first-order language
applies_to: formal languages
synonyms: [language of first-order logic, signature, vocabulary]
levels:
  undergraduate:
    context: first-order logic
    text: |-
      A _first-order language_ is a set of symbols for writing [formulas](/dictionary/definitions/formula-logic) of [first-order logic](/dictionary/definitions/first-order-logic), consisting of

      1. the logical symbols, which every first-order language shares: variables $x, y, z, \dots$, the [logical connectives](/dictionary/definitions/logical-connective), the [quantifiers](/dictionary/definitions/quantifier) $\forall$ and $\exists$, parentheses, and usually the equality symbol $=$, and
      2. the non-logical symbols, which are chosen for the subject: [constant symbols](/dictionary/definitions/constant-symbol), [function symbols](/dictionary/definitions/function-symbol) with their numbers of inputs, and [relation symbols](/dictionary/definitions/relation-symbol) with their numbers of places.
properties:
  - |-
    The non-logical symbols determine the language, so a first-order language is often identified with its set of non-logical symbols, called its _signature_.
  - |-
    The [terms](/dictionary/definitions/term-logic) and [formulas](/dictionary/definitions/formula-logic) of a first-order language are the strings of its symbols built by fixed rules, so they are defined without saying what the symbols mean.
  - |-
    An [interpretation](/dictionary/definitions/interpretation-logic) of a first-order language gives the symbols meanings: a [domain of discourse](/dictionary/definitions/domain-of-discourse) for the variables to range over, and an object, function, or relation for each non-logical symbol.
---
In computer science and linguistics, a "language" is a set of strings, such as the grammatical sentences of English or the valid programs of a programming language.
A first-order language is a set of symbols, and its formulas form a language in that sense.
