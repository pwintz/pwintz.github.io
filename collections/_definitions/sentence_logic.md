---
title: Sentence (Logic)
term: sentence
applies_to: formulas in logic
synonyms: [closed formula]
levels:
  undergraduate:
    context: first-order logic
    text: |-
      Consider a formula of [first-order logic](/dictionary/definitions/first-order-logic), such as $\forall x \, (x^2 \geq 0)$ or $x > 3$.
      The formula is a _sentence_ if it has no free variables: every variable in it is bound by a [quantifier](/dictionary/definitions/quantifier).
properties:
  - |-
    Once its symbols are [interpreted](/dictionary/definitions/interpretation-logic) in a structure (such as $\reals$ with its usual operations), a sentence is true or false, so it expresses a [proposition](/dictionary/definitions/proposition).
  - |-
    A formula with free variables, such as $x > 3$, expresses a [predicate](/dictionary/definitions/predicate).
    Quantifying every free variable turns it into a sentence.
---
In everyday grammar, a "sentence" is a complete sentence of every kind, including questions and commands, which are not propositions.

A sentence of logic is like a complete declarative sentence: once its symbols are interpreted, it says something that is true or false.
A formula with a free variable, read aloud, sounds like a sentence, such as "$x$ is greater than $3$," but it does not say anything true or false until $x$ has a value, so it is not a sentence of logic.
So the two meanings of "sentence" are related, but they do not match exactly.