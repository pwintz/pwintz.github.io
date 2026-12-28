---
published: false
title: Complete Proof System
term: complete (proof system)
applies_to: proof systems
levels:
  undergraduate:
    context: logic
    text: |-
      A [proof system](/dictionary/definitions/proof-system) is _complete_ if, for every set $\Gamma$ of [formulas](/dictionary/definitions/formula-logic) and every formula $\psi$,

      $$\Gamma \models \psi \quad \text{implies} \quad \Gamma \vdash \psi.$$

      That is, if $\Gamma$ [entails](/dictionary/definitions/entailment) $\psi$, which means that $\psi$ is true in every [interpretation](/dictionary/definitions/interpretation-logic) that makes all of the formulas in $\Gamma$ true, then there is a [deduction](/dictionary/definitions/deduction) of $\psi$ from $\Gamma$.
properties:
  - |-
    In a complete [proof system](/dictionary/definitions/proof-system) for [propositional logic](/dictionary/definitions/propositional-logic), every [tautology](/dictionary/definitions/tautology) can be deduced without [premises](/dictionary/definitions/premise).
  - |-
    [First-order logic](/dictionary/definitions/first-order-logic) has a [proof system](/dictionary/definitions/proof-system) that is both [sound](/dictionary/definitions/sound-proof-system) and complete (Gödel's completeness theorem).
---
Some authors require the condition only if $\Gamma$ is empty, which means that every [formula](/dictionary/definitions/formula-logic) that is true in every [interpretation](/dictionary/definitions/interpretation-logic) can be deduced from the [logical axioms](/dictionary/definitions/logical-axiom) alone.

The converse of completeness is [soundness](/dictionary/definitions/sound-proof-system).

### Complete theories

A theory is called _complete_ if, for each [sentence](/dictionary/definitions/sentence-logic) $\varphi$ in the language of the theory, $\varphi$ or $\neg \varphi$ can be deduced from the [axioms](/dictionary/definitions/axiom) of the theory.
This meaning is the one in Gödel's incompleteness theorems, so those theorems do not contradict Gödel's completeness theorem.
