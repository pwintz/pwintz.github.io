---
title: Interpretation (Logic)
term: interpretation
applies_to: formal languages
levels:
  high-school:
    text: |-
      Consider a statement written in symbols, such as $\exists x \, (x^2 = 2)$.
      An _interpretation_ of the statement says what the symbols mean: which objects the variables stand for, and what the other symbols, such as $=$ and the squaring operation, do.
      The same symbols can be true under one interpretation and false under another: $\exists x \, (x^2 = 2)$ is true if $x$ stands for [real numbers](/dictionary/definitions/real-number) and false if $x$ stands for [rational numbers](/dictionary/definitions/rational-number).
  undergraduate:
    context: first-order logic
    text: |-
      Consider a [first-order language](/dictionary/definitions/first-order-language) with [constant symbols](/dictionary/definitions/constant-symbol), [function symbols](/dictionary/definitions/function-symbol), and [relation symbols](/dictionary/definitions/relation-symbol).
      An _interpretation_ of the language consists of

      1. a nonempty set $D$, called the [domain of discourse](/dictionary/definitions/domain-of-discourse), whose elements are the [objects](/dictionary/definitions/object-logic),
      2. for each constant symbol $c$, an element $c^D$ of $D$,
      3. for each function symbol $f$ with $n$ inputs, a [function](/dictionary/definitions/function) $f^D : D^n \to D$, and
      4. for each relation symbol $R$ with $n$ places, a [relation](/dictionary/definitions/relation) $R^D \subseteq D^n$.
properties:
  - |-
    An interpretation gives each [sentence](/dictionary/definitions/sentence-logic) of the language a truth value, so a sentence expresses a [proposition](/dictionary/definitions/proposition) only once an interpretation is chosen.
  - |-
    An interpretation in which every sentence of a set $T$ is true is called a _model_ of $T$.
---
In everyday language, an "interpretation" is any explanation of what something means, as in the frequentist and Bayesian interpretations of [probability](/dictionary/definitions/probability); that meaning is not technical.
