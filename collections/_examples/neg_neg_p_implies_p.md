---
published: false
title: '$\neg \neg p \implies p$'
level: undergraduate
figure:
  widget: truth-table
  params:
    formula: "¬¬p ⟹ p"
    editable: false
  alt: "The truth table of not not p implies p, which is true in both rows. The reader can set p to true or false and see the steps that find the value of the formula."
is: [
  propositional_formula,
  tautology
]
values:
  propositional_logic: '$\neg \neg p \implies p$ is valid'
  intuitionistic_propositional_logic: '$\neg \neg p \implies p$ is not valid'
why:
  propositional_formula: >-
    $\neg \neg p \implies p$ is a propositional formula, because $\neg \neg p \implies p$ is built from the propositional variable $p$ with the connectives $\neg$ and $\implies$.
  tautology: >-
    $\neg \neg p \implies p$ is a tautology, because $\neg \neg p$ and $p$ have the same truth value under both truth assignments on $p$.
  propositional_logic: >-
    The formula is true under both truth assignments on $p$.
  intuitionistic_propositional_logic: >-
    A proof of $\neg \neg p$ shows only that $\neg p$ leads to a contradiction, which does not give a proof of $p$.
---
The formula $\neg \neg p \implies p$ is called _double negation elimination_.

A Kripke model shows that the formula is not valid in intuitionistic propositional logic.
Consider two states $w \leq v$ such that $p$ is true at $v$ but not at $w$.
No state makes $\neg p$ true, because $p$ is true at $v$ and both states satisfy $w \leq v$ and $v \leq v$.
Therefore, $\neg \neg p$ is true at $w$, but $p$ is not true at $w$, so $\neg \neg p \implies p$ is not true at $w$.
