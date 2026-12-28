---
published: false
title: '$p \implies (q \implies p)$'
level: undergraduate
figure:
  widget: truth-table
  params:
    formula: "p ⟹ (q ⟹ p)"
    editable: false
  alt: "The truth table of p implies (q implies p), which is true in all four rows. The reader can set p and q to true or false and see the steps that find the value of the formula."
is: [
  propositional_formula,
  tautology,
  logical_axiom
]
why:
  propositional_formula: >-
    $p \implies (q \implies p)$ is a propositional formula, because $p \implies (q \implies p)$ is built from the propositional variables $p$ and $q$ with the connective $\implies$.
  tautology: >-
    $p \implies (q \implies p)$ is a tautology, because no truth assignment makes $p \implies (q \implies p)$ false: if $p$ is true, then $q \implies p$ is true, and if $p$ is false, then the whole implication is true.
  logical_axiom: >-
    $p \implies (q \implies p)$ is a logical axiom of each proof system that has the axiom scheme $\alpha \implies (\beta \implies \alpha)$, because replacing $\alpha$ by $p$ and $\beta$ by $q$ gives $p \implies (q \implies p)$.
---
See [this example](/dictionary/examples/p-implies-p) for a proof system that has the axiom scheme $\alpha \implies (\beta \implies \alpha)$.
