---
published: false
title: Logical Axiom
term: logical axiom
applies_to: formal proofs
levels:
  undergraduate:
    context: logic
    text: |-
      A _logical axiom_ of a [proof system](/dictionary/definitions/proof-system) is a [formula](/dictionary/definitions/formula-logic) $\varphi$ such that

      1. $\varphi$ is true in every [interpretation](/dictionary/definitions/interpretation-logic) (in [propositional logic](/dictionary/definitions/propositional-logic), under every [truth assignment](/dictionary/definitions/truth-assignment)), and
      2. $\varphi$ is one of the formulas that the proof system chooses as starting points, which means that every [deduction](/dictionary/definitions/deduction) may use $\varphi$ as a step without [inferring](/dictionary/definitions/rule-of-inference) $\varphi$ from earlier steps.
properties:
  - |-
    Every logical axiom of [propositional logic](/dictionary/definitions/propositional-logic) is a [tautology](/dictionary/definitions/tautology).
  - |-
    Different [proof systems](/dictionary/definitions/proof-system) for the same [logic](/dictionary/definitions/logical-system) can have different logical axioms.
---
Logical axioms are usually given by [formula schemes](/dictionary/definitions/formula-scheme): every [instance](/dictionary/definitions/instance-logic) of each scheme is a logical axiom.

Some [proof systems](/dictionary/definitions/proof-system) choose every [tautology](/dictionary/definitions/tautology) as a logical axiom.
[Natural deduction](/dictionary/definitions/natural-deduction), which is a more general kind of proof system, usually has no logical axioms.

The [axioms](/dictionary/definitions/axiom) of a particular theory, such as the axioms of a group, are called _nonlogical axioms_ or _proper axioms_.
A nonlogical axiom is true in some [interpretations](/dictionary/definitions/interpretation-logic) and false in others.
See [this example](/dictionary/examples/for-all-x-for-all-y-x-cdot-y-eq-y-cdot-x).
