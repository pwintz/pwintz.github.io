---
title: 'Negation $\neg$ ("not")'
level: high-school
description: |-
  The [logical connective](/dictionary/definitions/logical-connective) $\neg$ means "not."
  For a statement $p$, the [_negation_](/dictionary/definitions/negation) $\neg p$ ("not $p$") is true if $p$ is false, and is false if $p$ is true.
figure:
  widget: truth-table
  params:
    formula: "¬p"
    editable: false
  alt: "The truth table of not p: when p is true, not p is false, and when p is false, not p is true. The reader can set p to true or false and see the steps that find the value of not p."
is: [logical_connective]
is_not: [
  binary_operation,
  idempotent
]
why:
  logical_connective: >-
    The symbol $\neg$ is a logical connective, because $\neg$ turns a statement $p$ into a new statement $\neg p$ whose truth value is determined by the truth value of $p$.
  binary_operation: >-
    The connective $\neg$ is not a binary operation, because $\neg$ takes one truth value, not two.
  idempotent: >-
    The connective $\neg$ is not idempotent, because applying $\neg$ twice is not the same as applying $\neg$ once: $\neg \text{true}$ is false, but $\neg \neg \text{true}$ is true.
---
