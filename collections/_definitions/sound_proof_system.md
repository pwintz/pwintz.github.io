---
published: false
title: Sound Proof System
term: sound (proof system)
applies_to: proof systems
levels:
  undergraduate:
    context: logic
    text: |-
      A [proof system](/dictionary/definitions/proof-system) is _sound_ if, for every set $\Gamma$ of [formulas](/dictionary/definitions/formula-logic) and every formula $\psi$,

      $$\Gamma \vdash \psi \quad \text{implies} \quad \Gamma \models \psi.$$

      That is, if there is a [deduction](/dictionary/definitions/deduction) of $\psi$ from $\Gamma$, then $\Gamma$ [entails](/dictionary/definitions/entailment) $\psi$, which means that $\psi$ is true in every [interpretation](/dictionary/definitions/interpretation-logic) that makes all of the formulas in $\Gamma$ true.
properties:
  - |-
    If every [rule of inference](/dictionary/definitions/rule-of-inference) of a [proof system](/dictionary/definitions/proof-system) is [sound](/dictionary/definitions/sound-rule-of-inference), then the proof system is sound.
---
See the [notes on deduction](/dictionary/definitions/deduction#soundness) for why sound rules of inference give a sound [proof system](/dictionary/definitions/proof-system).

Some authors require the condition only if $\Gamma$ is empty, which means that every [formula](/dictionary/definitions/formula-logic) deduced from the [logical axioms](/dictionary/definitions/logical-axiom) alone is true in every [interpretation](/dictionary/definitions/interpretation-logic).

The converse of soundness is [completeness](/dictionary/definitions/complete-proof-system).
A [sound argument](/dictionary/definitions/sound-argument) is a different concept.
