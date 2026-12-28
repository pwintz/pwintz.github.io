---
title: 'Disjunction $\lor$ ("or")'
level: high-school
description: |-
  The [logical connective](/dictionary/definitions/logical-connective) $\lor$ means "or."
  For statements $p$ and $q$, the _disjunction_ $p \lor q$ ("$p$ or $q$") is true if at least one of $p$ and $q$ is true, and is false if $p$ and $q$ are both false.
figure:
  widget: truth-table
  params:
    formula: "p ∨ q"
    editable: false
  alt: "The truth table of p or q, which is false only in the row where p and q are both false. The reader can set p and q to true or false and see the steps that find the value of p or q."
is: [
  logical_connective,
  binary_operation,
  commutative,
  associative
]
values:
  identity_element: 'The identity element is $\text{false}$'
why:
  logical_connective: >-
    The symbol $\lor$ is a logical connective, because $\lor$ combines two statements $p$ and $q$ into a new statement $p \lor q$ whose truth value is determined by the truth values of $p$ and $q$.
  binary_operation: >-
    The connective $\lor$ is a binary operation on the set of truth values $\setdef{\text{true}, \text{false}}$, because $\lor$ combines two truth values into one truth value: for example, $\text{true} \lor \text{false} = \text{true}$.
  commutative: >-
    The connective $\lor$ is commutative, because $p \lor q$ and $q \lor p$ are both false if $p$ and $q$ are false, and are both true otherwise.
  associative: >-
    The connective $\lor$ is associative, because $(p \lor q) \lor r$ and $p \lor (q \lor r)$ are both false if $p$, $q$, and $r$ are all false, and are both true otherwise.
  identity_element: >-
    If $p$ is true, then $\text{false} \lor p$ and $p \lor \text{false}$ are true, and if $p$ is false, then both are false, so each has the same truth value as $p$.
---
The disjunction $p \lor q$ is true when $p$ and $q$ are both true, so "or" in logic is the inclusive "or."
