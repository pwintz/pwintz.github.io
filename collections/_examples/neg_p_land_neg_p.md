---
published: false
title: '$\neg (p \land \neg p)$'
level: undergraduate
figure:
  widget: truth-table
  params:
    formula: "¬(p ∧ ¬p)"
    editable: false
  alt: "The truth table of not (p and not p), which is true in both rows. The reader can set p to true or false and see the steps that find the value of the formula."
is: [
  propositional_formula,
  tautology
]
values:
  propositional_logic: '$\neg (p \land \neg p)$ is valid'
  intuitionistic_propositional_logic: '$\neg (p \land \neg p)$ is valid'
why:
  propositional_formula: >-
    $\neg (p \land \neg p)$ is a propositional formula, because $\neg (p \land \neg p)$ is built from the propositional variable $p$ with the connectives $\neg$ and $\land$.
  tautology: >-
    $\neg (p \land \neg p)$ is a tautology, because $p$ and $\neg p$ have opposite truth values, so $p \land \neg p$ is false under both truth assignments on $p$.
  propositional_logic: >-
    The formula is true under both truth assignments on $p$.
  intuitionistic_propositional_logic: >-
    A proof of $p \land \neg p$ is a proof of $p$ together with a method that turns every proof of $p$ into a contradiction, so every proof of $p \land \neg p$ gives a contradiction.
---
The formula $\neg (p \land \neg p)$ is called the _law of noncontradiction_.
