---
title: 'The contradiction $p \land \neg p$'
level: undergraduate
figure:
  widget: truth-table
  params:
    formula: "p ∧ ¬p"
    editable: false
  alt: "The truth table of p and not p, which is false in both rows. The reader can set p to true or false and see the steps that find the value of p and not p."
is: [propositional_formula]
is_not: [
  tautology,
  satisfiable
]
why:
  propositional_formula: >-
    $p \land \neg p$ is a propositional formula, because $p \land \neg p$ is built from the propositional variable $p$ with the connectives $\land$ and $\neg$.
  tautology: >-
    $p \land \neg p$ is not a tautology, because the truth assignment that makes $p$ true makes $\neg p$ false, so $p \land \neg p$ is false.
  satisfiable: >-
    $p \land \neg p$ is not satisfiable, because $p$ and $\neg p$ have opposite truth values under every truth assignment, so $p \land \neg p$ is false under both truth assignments on $p$.
---
