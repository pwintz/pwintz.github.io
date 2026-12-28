---
published: false
title: Entailment
term: entailment
applies_to: statements
synonyms: [logical consequence, semantic consequence, semantic entailment]
levels:
  high-school:
    text: |-
      A list of statements _entails_ another statement if the other statement is true in every situation in which all of the statements in the list are true.

      For example, "All humans are mortal" and "Socrates is human" together entail "Socrates is mortal"; see [this example](/dictionary/examples/socrates-syllogism).
  undergraduate:
    context: logic
    text: |-
      Consider a set $\Gamma$ of [formulas](/dictionary/definitions/formula-logic) and a formula $\psi$.
      The set $\Gamma$ _entails_ $\psi$ if $\psi$ is true in every [interpretation](/dictionary/definitions/interpretation-logic) that makes all of the formulas in $\Gamma$ true.
      This is written

      $$\Gamma \models \psi.$$

      The relation $\models$ between sets of formulas and formulas is called _entailment_.
properties:
  - |-
    An [argument](/dictionary/definitions/argument-logic) is [valid](/dictionary/definitions/valid-argument) if and only if the [premises](/dictionary/definitions/premise) of the argument entail the [conclusion](/dictionary/definitions/conclusion).
  - |-
    For two [sentences](/dictionary/definitions/sentence-logic) $\varphi$ and $\psi$, the sentence $\varphi$ entails $\psi$ if and only if the sentence $\varphi \implies \psi$ is true in every [interpretation](/dictionary/definitions/interpretation-logic).
  - |-
    The [empty set](/dictionary/definitions/empty-set) entails $\psi$, written $\models \psi$, if and only if $\psi$ is true in every [interpretation](/dictionary/definitions/interpretation-logic).
  - |-
    If no [interpretation](/dictionary/definitions/interpretation-logic) makes all of the formulas in $\Gamma$ true, then $\Gamma$ entails every formula.
---
### Entailment and deduction

The symbols $\models$ and $\vdash$ look similar but have different meanings: $\Gamma \models \psi$ is about truth, whereas $\Gamma \vdash \psi$ says that there is a [deduction](/dictionary/definitions/deduction) of $\psi$ from $\Gamma$.
Some authors call $\models$ "semantic entailment" and $\vdash$ "syntactic entailment."
In a [proof system](/dictionary/definitions/proof-system) that is [sound](/dictionary/definitions/sound-proof-system) and [complete](/dictionary/definitions/complete-proof-system), the two relations are the same.

### Entailment and implication

The expression $\varphi \implies \psi$ is a [formula](/dictionary/definitions/formula-logic), which can be true in one [interpretation](/dictionary/definitions/interpretation-logic) and false in another.
The expression $\varphi \models \psi$ is not a formula of the [logic](/dictionary/definitions/logical-system), but a statement about two formulas and all interpretations.

### Truth in one interpretation

The symbol $\models$ has a second meaning: if $\mathcal{M}$ is an [interpretation](/dictionary/definitions/interpretation-logic) instead of a set of formulas, then $\mathcal{M} \models \psi$ means that $\psi$ is true in $\mathcal{M}$.
