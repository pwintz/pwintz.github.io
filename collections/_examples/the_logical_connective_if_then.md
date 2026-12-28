---
title: 'Implication $\implies$ ("if … then")'
level: high-school
description: |-
  The [logical connective](/dictionary/definitions/logical-connective) $\implies$ means "if … then."
  For statements $p$ and $q$, the _implication_ $p \implies q$ ("if $p$, then $q$") is false if $p$ is true and $q$ is false, and is true otherwise.
figure:
  widget: truth-table
  params:
    formula: "p ⟹ q"
    editable: false
  alt: "The truth table of if p, then q, which is false only in the row where p is true and q is false. The reader can set p and q to true or false and see the steps that find the value of the implication."
is: [
  logical_connective,
  binary_operation
]
is_not: [
  commutative,
  associative
]
values:
  identity_element: 'None'
why:
  logical_connective: >-
    The symbol $\implies$ is a logical connective, because $\implies$ combines two statements $p$ and $q$ into a new statement $p \implies q$ whose truth value is determined by the truth values of $p$ and $q$.
  binary_operation: >-
    The connective $\implies$ is a binary operation on the set of truth values $\setdef{\text{true}, \text{false}}$, because $\implies$ combines two truth values into one truth value: for example, $\text{true} \implies \text{false} = \text{false}$.
  commutative: >-
    The connective $\implies$ is not commutative, because $\text{true} \implies \text{false}$ is false, but $\text{false} \implies \text{true}$ is true.
    The statement $q \implies p$ is the [converse](/dictionary/definitions/converse-statement) of $p \implies q$.
  associative: >-
    The connective $\implies$ is not associative, because $(\text{false} \implies \text{false}) \implies \text{false}$ is false, but $\text{false} \implies (\text{false} \implies \text{false})$ is true.
  identity_element: >-
    An identity element $e$ would give $p \implies e$ the same truth value as $p$ for each $p$.
    The value $\text{true}$ is not an identity element, because $\text{false} \implies \text{true}$ is true, and the value $\text{false}$ is not an identity element, because $\text{true} \implies \text{false}$ is false.
---
If $p$ is false, then the implication $p \implies q$ is true, regardless of whether $q$ is true.
