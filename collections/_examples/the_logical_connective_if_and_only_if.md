---
title: 'Biconditional $\iff$ ("if and only if")'
level: high-school
description: |-
  The [logical connective](/dictionary/definitions/logical-connective) $\iff$ means "if and only if."
  For statements $p$ and $q$, the _biconditional_ $p \iff q$ ("$p$ if and only if $q$") is true if $p$ and $q$ have the same truth value, and is false otherwise.
figure:
  widget: truth-table
  params:
    formula: "p ⟺ q"
    editable: false
  alt: "The truth table of p if and only if q, which is true in the two rows where p and q have the same truth value. The reader can set p and q to true or false and see the steps that find the value of the biconditional."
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
    The symbol $\iff$ is a logical connective, because $\iff$ combines two statements $p$ and $q$ into a new statement $p \iff q$ whose truth value is determined by the truth values of $p$ and $q$.
  binary_operation: >-
    The connective $\iff$ is a binary operation on the set of truth values $\setdef{\text{true}, \text{false}}$, because $\iff$ combines two truth values into one truth value: for example, $\text{true} \iff \text{false} = \text{false}$.
  commutative: >-
    The connective $\iff$ is commutative, because $p \iff q$ and $q \iff p$ are both true if $p$ and $q$ have the same truth value, and are both false otherwise.
  associative: >-
    The connective $\iff$ is associative, because $(p \iff q) \iff r$ and $p \iff (q \iff r)$ are both true if an even number of $p$, $q$, and $r$ are false, and are both false otherwise.
  identity_element: >-
    The statements $\text{true} \iff p$ and $p \iff \text{true}$ are true if $p$ is true, and are false if $p$ is false, so each has the same truth value as $p$.
---
