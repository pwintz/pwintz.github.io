---
title: Logical System
term: logical system
applies_to: formal languages
synonyms: [logic]
levels:
  undergraduate:
    context: logic
    text: |-
      A _logical system_, also called a _logic_, consists of

      1. a [formal language](/dictionary/definitions/formal-language), whose _grammar_ determines which strings of [symbols](/dictionary/definitions/symbol-logic) are [formulas](/dictionary/definitions/formula-logic),
      2. a set of [interpretations](/dictionary/definitions/interpretation-logic) of the formal language, and
      3. a set of rules that determine whether each formula is true in each interpretation.
properties:
  - |-
    In [propositional logic](/dictionary/definitions/propositional-logic), the interpretations are the [truth assignments](/dictionary/definitions/truth-assignment).
  - |-
    A logical system determines which [formulas](/dictionary/definitions/formula-logic) each set of formulas [entails](/dictionary/definitions/entailment).
  - |-
    The same logical system can have many [proof systems](/dictionary/definitions/proof-system).
---
Two logical systems can have the same formulas but different interpretations.
For example, classical [propositional logic](/dictionary/definitions/propositional-logic) and [intuitionistic propositional logic](/dictionary/definitions/intuitionistic-propositional-logic) have the same formulas, but $p \lor \neg p$ is true in every [interpretation](/dictionary/definitions/interpretation-logic) only in the classical logic.

Some authors include a [proof system](/dictionary/definitions/proof-system) in the definition of a logical system.
A [formal language](/dictionary/definitions/formal-language) together with a proof system, with or without interpretations, is a [formal system](/dictionary/definitions/formal-system).

"Logic" is also the name of the field that studies valid reasoning, which is a related but different meaning.
