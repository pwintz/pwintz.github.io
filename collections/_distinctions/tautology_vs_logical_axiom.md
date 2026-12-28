---
published: false
title: Tautology vs. Logical Axiom
kind: siblings
areas: [language, sets]
summary: >
  Tautologies and logical axioms are both formulas that are true no matter how their symbols are interpreted, but the two terms describe different things about a formula.
  A [tautology](/dictionary/definitions/tautology) is a formula of [propositional logic](/dictionary/definitions/propositional-logic) that is true for every choice of true or false for its variables, so a [truth table](/dictionary/definitions/truth-table) shows whether a formula is a tautology.
  A [logical axiom](/dictionary/definitions/logical-axiom) is a formula that a [proof system](/dictionary/definitions/proof-system) chooses as a starting point for [deductions](/dictionary/definitions/deduction), so whether a formula is a logical axiom depends on the proof system, not only on the formula.
  In [first-order logic](/dictionary/definitions/first-order-logic), some logical axioms are not tautologies, because they are true due to the meanings of the [quantifiers](/dictionary/definitions/quantifier) $\forall$ and $\exists$.
relation:
  - context: 'In propositional logic:'
    relation: logical axioms ⊆ tautologies
terms:
  - tautology
  - logical_axiom
examples:
  - example: p_implies_q_implies_p
  - example: p_implies_p
    why: >-
      $p \implies p$ shows that a tautology does not need to be a logical axiom: a proof system can deduce the tautology from its logical axioms instead.
  - example: for_all_x_P_x_implies_P_c
    why: >-
      $\forall x \, P(x) \implies P(c)$ shows that a logical axiom of first-order logic does not need to be a tautology: the formula is true in every interpretation, but only because of the meaning of $\forall$.
  - example: for_all_x_for_all_y_x_cdot_y_eq_y_cdot_x
see_also:
  - premise_vs_axiom
  - identity_equation_vs_tautology
  - axiom_vs_postulate_vs_assumption
---
## Notes

- In a [complete](/dictionary/definitions/complete-proof-system) proof system for [propositional logic](/dictionary/definitions/propositional-logic), every [tautology](/dictionary/definitions/tautology) can be deduced from the [logical axioms](/dictionary/definitions/logical-axiom) alone, without any [premises](/dictionary/definitions/premise).
  A few [formula schemes](/dictionary/definitions/formula-scheme) are enough for a complete proof system.
- Some [proof systems](/dictionary/definitions/proof-system) choose every tautology as a logical axiom.
  In such a system for propositional logic, the two terms describe the same formulas.
- Some authors also call a first-order formula a tautology if the formula is an [instance](/dictionary/definitions/instance-logic) of a propositional tautology, such as $\forall x \, P(x) \lor \neg \forall x \, P(x)$.
