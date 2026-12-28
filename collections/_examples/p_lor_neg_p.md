---
title: 'The tautology $p \lor \neg p$'
level: undergraduate
figure:
  widget: truth-table
  params:
    formula: "p ∨ ¬p"
    editable: false
  alt: "The truth table of p or not p, which is true in both rows. The reader can set p to true or false and see the steps that find the value of p or not p."
is: [
  propositional_formula,
  tautology,
  satisfiable
]
is_not: [
  proposition,
  identity_equation
]
values:
  propositional_logic: '$p \lor \neg p$ is valid'
  intuitionistic_propositional_logic: '$p \lor \neg p$ is not valid'
why:
  propositional_logic: >-
    The formula is true under both truth assignments on $p$.
  intuitionistic_propositional_logic: >-
    A proof of $p \lor \neg p$ is a proof of $p$ or a proof of $\neg p$, and there is no method that gives one of the two for every statement $p$.
  propositional_formula: >-
    $p \lor \neg p$ is a propositional formula, because $p \lor \neg p$ is built from the propositional variable $p$ with the connectives $\lor$ and $\neg$.
  proposition: >-
    $p \lor \neg p$ is not a proposition, although $p \lor \neg p$ is true for every truth value of $p$: the formula is a pattern, and each substitution of a proposition for $p$, such as "$7$ is prime or $7$ is not prime," gives a different proposition.
  tautology: >-
    $p \lor \neg p$ is a tautology, because $p \lor \neg p$ is true under both truth assignments on $p$: if $p$ is true, then $p$ is true, and if $p$ is false, then $\neg p$ is true.
  identity_equation: >-
    $p \lor \neg p$ is not an identity, because $p \lor \neg p$ is a propositional formula, not an equation.
  satisfiable: >-
    $p \lor \neg p$ is satisfiable, because the truth assignment that makes $p$ true makes $p \lor \neg p$ true.
---
