---
title: 'Conjunction $\land$ ("and")'
level: high-school
description: |-
  The [logical connective](/dictionary/definitions/logical-connective) $\land$ means "and."
  For statements $p$ and $q$, the _conjunction_ $p \land q$ ("$p$ and $q$") is true if $p$ and $q$ are both true, and is false otherwise.
figure:
  widget: truth-table
  params:
    formula: "p ∧ q"
    editable: false
  alt: "The truth table of p and q, which is true only in the row where p and q are both true. The reader can set p and q to true or false and see the steps that find the value of p and q."
is: [
  logical_connective,
  binary_operation,
  commutative,
  associative
]
values:
  identity_element: 'The identity element is $\text{true}$'
why:
  logical_connective: >-
    The symbol $\land$ is a logical connective, because $\land$ combines two statements $p$ and $q$ into a new statement $p \land q$ whose truth value is determined by the truth values of $p$ and $q$.
  binary_operation: >-
    The connective $\land$ is a binary operation on the set of truth values $\setdef{\text{true}, \text{false}}$, because $\land$ combines two truth values into one truth value: for example, $\text{true} \land \text{false} = \text{false}$.
  commutative: >-
    The connective $\land$ is commutative, because $p \land q$ and $q \land p$ are both true if $p$ and $q$ are true, and are both false otherwise.
  associative: >-
    The connective $\land$ is associative, because $(p \land q) \land r$ and $p \land (q \land r)$ are both true if $p$, $q$, and $r$ are all true, and are both false otherwise.
  identity_element: >-
    If $p$ is true, then $\text{true} \land p$ and $p \land \text{true}$ are true, and if $p$ is false, then both are false, so each has the same truth value as $p$.
---
