---
title: 'Modus ponens: from $p$ and $p \implies q$, infer $q$'
level: high-school
detail: |-
  $$\frac{p \qquad p \implies q}{q}$$
description: |-
  _Modus ponens_ says that from a statement $p$ and the statement $p \implies q$ ("if $p$, then $q$"), one may conclude the statement $q$.
  For example, from "It is raining" and "If it is raining, then the ground is wet," one may conclude "The ground is wet."
is: [
  rule_of_inference,
  sound_rule_of_inference
]
values:
  premise: '$p$ and $p \implies q$'
  conclusion: '$q$'
  formula_scheme: '$p$, $p \implies q$, and $q$'
why:
  premise: >-
    The premises of a rule of inference are written above the line.
  conclusion: >-
    The conclusion of a rule of inference is written below the line.
  formula_scheme: >-
    The letters $p$ and $q$ are [metavariables](/dictionary/definitions/metavariable), which stand for arbitrary formulas, so each premise and the conclusion of modus ponens is a formula scheme.
  rule_of_inference: >-
    Modus ponens is a rule of inference, because modus ponens says that every statement of the form $q$ may be concluded from statements of the forms $p$ and $p \implies q$.
  sound_rule_of_inference: >-
    Modus ponens is sound, because $q$ is true in every interpretation that makes $p$ and $p \implies q$ true: if $p$ were true and $q$ were false, then $p \implies q$ would be false.
---
Replacing $p$ and $q$ by formulas gives an [instance](/dictionary/definitions/instance-logic) of modus ponens.
For example, replacing $p$ by $r \land s$ and $q$ by $\neg t$ gives the instance

$$\frac{r \land s \qquad (r \land s) \implies \neg t}{\neg t}.$$

Both occurrences of $p$ are replaced by the same formula, $r \land s$.

Modus ponens is sometimes confused with concluding $p$ from $q$ and $p \implies q$, which is not valid.
See [this example](/dictionary/examples/the-argument-if-it-rained-the-ground-is-wet-the-ground-is-wet-therefore-it-rained).
