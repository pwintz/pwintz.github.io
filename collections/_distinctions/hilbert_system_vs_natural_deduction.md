---
published: false
title: Hilbert System vs. Natural Deduction
kind: siblings
areas: [sets]
summary: >
  Hilbert systems and natural deduction are two kinds of [proof systems](/dictionary/definitions/proof-system), which determine how formulas can be deduced.
  In a [Hilbert system](/dictionary/definitions/hilbert-system), each step of a [deduction](/dictionary/definitions/deduction) is a premise, a [logical axiom](/dictionary/definitions/logical-axiom), or a formula inferred from earlier formulas, usually with many logical axioms and few rules.
  In [natural deduction](/dictionary/definitions/natural-deduction), a deduction can also make a temporary assumption and discharge it later, usually with many rules and no logical axioms.
  Natural deduction is closer to how people write proofs: to prove "if $P$, then $Q$," assume $P$ and prove $Q$.
relation:
  - context: 'For the standard proof systems of classical propositional and first-order logic:'
    relation: formulas deducible in a Hilbert system = formulas deducible in natural deduction
terms:
  - hilbert_system
  - natural_deduction
examples:
  - example: the_proof_system_with_modus_ponens_and_three_axiom_schemes
  - example: the_introduction_and_elimination_rules_for_implication
  - example: p_implies_p
see_also:
  - classical_vs_intuitionistic_propositional_logic
  - tautology_vs_logical_axiom
  - argument_vs_deduction
---
## Notes

- Both kinds of [proof systems](/dictionary/definitions/proof-system) can be used for the same [logic](/dictionary/definitions/logical-system), so the choice between them does not change which formulas are true.
- A [deduction](/dictionary/definitions/deduction) in natural deduction is often shorter and easier to find, but a Hilbert system is easier to describe and to prove facts about, because there are few rules to consider.
- The deduction theorem for [Hilbert systems](/dictionary/definitions/hilbert-system) plays the role of the introduction rule for $\implies$ in [natural deduction](/dictionary/definitions/natural-deduction).
