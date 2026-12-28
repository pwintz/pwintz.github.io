---
published: false
title: Classical vs. Intuitionistic Propositional Logic
kind: siblings
areas: [sets]
summary: >
  In classical [propositional logic](/dictionary/definitions/propositional-logic), which is usually called just "propositional logic," every statement is either true or false, so "$p$ or not $p$" is true for every statement $p$.
  This rule does not say which of $p$ and "not $p$" is true, or how to find out.
  [Intuitionistic propositional logic](/dictionary/definitions/intuitionistic-propositional-logic) has the same formulas, but a formula counts as true only if the formula has a proof, so "$p$ or not $p$" requires a proof of $p$ or a proof of "not $p$."
  As a result, some formulas that are valid in classical logic, which means that they are true in every interpretation, are not valid in intuitionistic logic.
relation:
  - context: 'For valid propositional formulas:'
    relation: intuitionistically valid formulas ⊂ classically valid formulas
terms:
  - propositional_logic
  - intuitionistic_propositional_logic
examples_note: >-
  Each cell says whether the formula is valid, which means true in every interpretation, in the logic of that column.
examples:
  - example: neg_p_land_neg_p
  - example: p_implies_neg_neg_p
  - example: neg_neg_p_implies_p
  - example: p_lor_neg_p
see_also:
  - propositional_vs_first_order_logic
  - tautology_vs_logical_axiom
  - hilbert_system_vs_natural_deduction
---
## Notes

- The formula $p \lor \neg p$ is called the _law of excluded middle_.
  Adding the law to intuitionistic logic, for every formula in place of $p$, gives classical logic.
- Intuitionistic logic does not say that $p \lor \neg p$ is false.
  In both logics, there is no [interpretation](/dictionary/definitions/interpretation-logic) that makes $\neg (p \lor \neg p)$ true.
- Both logics allow proving $\neg p$ by assuming $p$ and deducing a contradiction, because that is what $\neg p$ means in intuitionistic logic.
  Only classical logic allows proving $p$ by assuming $\neg p$ and deducing a contradiction, because that argument proves $\neg \neg p$ and then uses $\neg \neg p \implies p$.
- A [truth table](/dictionary/definitions/truth-table) with the values true and false decides whether a formula is valid in classical logic, but not in intuitionistic logic.
