---
published: false
title: '$p \implies \neg \neg p$'
level: undergraduate
figure:
  widget: truth-table
  params:
    formula: "p ⟹ ¬¬p"
    editable: false
  alt: "The truth table of p implies not not p, which is true in both rows. The reader can set p to true or false and see the steps that find the value of the formula."
is: [
  propositional_formula,
  tautology
]
values:
  propositional_logic: '$p \implies \neg \neg p$ is valid'
  intuitionistic_propositional_logic: '$p \implies \neg \neg p$ is valid'
why:
  propositional_formula: >-
    $p \implies \neg \neg p$ is a propositional formula, because $p \implies \neg \neg p$ is built from the propositional variable $p$ with the connectives $\neg$ and $\implies$.
  tautology: >-
    $p \implies \neg \neg p$ is a tautology, because $p$ and $\neg \neg p$ have the same truth value under both truth assignments on $p$.
  propositional_logic: >-
    The formula is true under both truth assignments on $p$.
  intuitionistic_propositional_logic: >-
    Given a proof of $p$, every proof of $\neg p$ gives a contradiction, so the proof of $p$ gives a proof of $\neg \neg p$.
---
The converse, $\neg \neg p \implies p$, is not valid in intuitionistic propositional logic.
See [this example](/dictionary/examples/neg-neg-p-implies-p).
