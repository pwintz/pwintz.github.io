---
published: false
title: '$p \implies p$'
level: undergraduate
description: |-
  Consider the [proof system](/dictionary/definitions/proof-system) for propositional logic whose only rule of inference is [modus ponens](/dictionary/examples/modus-ponens) and whose logical axioms are all of the instances of the following three formula schemes:

  1. $\alpha \implies (\beta \implies \alpha)$,
  2. $(\alpha \implies (\beta \implies \gamma)) \implies ((\alpha \implies \beta) \implies (\alpha \implies \gamma))$, and
  3. $(\neg \alpha \implies \neg \beta) \implies (\beta \implies \alpha)$.
figure:
  widget: truth-table
  params:
    formula: "p ⟹ p"
    editable: false
  alt: "The truth table of p implies p, which is true in both rows. The reader can set p to true or false and see the steps that find the value of the formula."
is: [
  propositional_formula,
  tautology
]
is_not: [logical_axiom]
values:
  hilbert_system: '$p \implies p$ is deduced in $5$ steps'
  natural_deduction: '$p \implies p$ is deduced in $2$ steps'
why:
  hilbert_system: >-
    In the Hilbert system with modus ponens as its only rule and three axiom schemes, the deduction uses three logical axioms and applies modus ponens twice.
  natural_deduction: >-
    In natural deduction, the deduction assumes $p$ temporarily and then infers $p \implies p$, which discharges the assumption.
  propositional_formula: >-
    $p \implies p$ is a propositional formula, because $p \implies p$ is built from the propositional variable $p$ with the connective $\implies$.
  tautology: >-
    $p \implies p$ is a tautology, because an implication is false only if its first part is true and its second part is false, and the two parts of $p \implies p$ have the same truth value.
  logical_axiom: >-
    $p \implies p$ is not a logical axiom of the proof system whose logical axioms are the instances of $\alpha \implies (\beta \implies \alpha)$, $(\alpha \implies (\beta \implies \gamma)) \implies ((\alpha \implies \beta) \implies (\alpha \implies \gamma))$, and $(\neg \alpha \implies \neg \beta) \implies (\beta \implies \alpha)$.
    In each instance of these schemes, at least one side of the main implication is itself an implication, but both sides of $p \implies p$ are the single variable $p$.
---
### In a Hilbert system

The proof system described above deduces $p \implies p$ from its logical axioms, without any premises:

1. $p \implies ((p \implies p) \implies p)$ (scheme 1, with $p$ for $\alpha$ and $p \implies p$ for $\beta$),
2. $(p \implies ((p \implies p) \implies p)) \implies ((p \implies (p \implies p)) \implies (p \implies p))$ (scheme 2, with $p$ for $\alpha$ and $\gamma$, and $p \implies p$ for $\beta$),
3. $(p \implies (p \implies p)) \implies (p \implies p)$ (modus ponens from 1 and 2),
4. $p \implies (p \implies p)$ (scheme 1, with $p$ for $\alpha$ and $\beta$),
5. $p \implies p$ (modus ponens from 4 and 3).

Another proof system could choose $\alpha \implies \alpha$ as an axiom scheme, and then $p \implies p$ would be a logical axiom.

### In natural deduction

The deduction uses the [introduction rule for $\implies$](/dictionary/examples/the-introduction-and-elimination-rules-for-implication):

1. $p$ (temporary assumption),
2. $p \implies p$ (introduction of $\implies$, which discharges the assumption in step 1).
