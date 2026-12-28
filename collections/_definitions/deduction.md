---
title: Deduction (Logic)
term: deduction
applies_to: arguments
synonyms: [derivation, formal proof]
levels:
  high-school:
    text: |-
      A _deduction_ is a chain of steps that starts from [premises](/dictionary/definitions/premise) and reaches a [conclusion](/dictionary/definitions/conclusion), where each step follows from earlier steps by a [basic rule of logic](/dictionary/definitions/rule-of-inference).
      For example, from "If it is raining, then the ground is wet" and "It is raining," one step of deduction gives "The ground is wet."
  undergraduate:
    context: logic
    text: |-
      Consider a set $\Gamma$ of [formulas](/dictionary/definitions/formula-logic), called the [premises](/dictionary/definitions/premise), and a [proof system](/dictionary/definitions/proof-system), which consists of a set of [logical axioms](/dictionary/definitions/logical-axiom) and a set of [rules of inference](/dictionary/definitions/rule-of-inference).
      A _deduction_ of a formula $\psi$ from $\Gamma$ is a finite sequence of formulas $\varphi_1, \varphi_2, \dots, \varphi_k$ such that $\varphi_k = \psi$ and each formula $\varphi_i$ is one of the following:

      1. a premise in $\Gamma$,
      2. a logical axiom, or
      3. the [conclusion](/dictionary/definitions/conclusion) of a rule of inference whose premises are among $\varphi_1, \dots, \varphi_{i - 1}$.

      If there is a deduction of $\psi$ from $\Gamma$, then $\psi$ is _deducible_ from $\Gamma$, which is written

      $$\Gamma \vdash \psi.$$
---
"Deductive reasoning," which draws [conclusions](/dictionary/definitions/conclusion) that the [premises](/dictionary/definitions/premise) guarantee, is contrasted with "inductive reasoning," which draws general conclusions from examples that make them likely but do not guarantee them.

A deduction shows that an [argument](/dictionary/definitions/argument-logic) is [valid](/dictionary/definitions/valid-argument); see [argument vs. deduction](/dictionary/distinctions/argument-vs-deduction).

### Logical axioms and axioms of a theory

In [propositional logic](/dictionary/definitions/propositional-logic), every [logical axiom](/dictionary/definitions/logical-axiom) is a [tautology](/dictionary/definitions/tautology); see [tautology vs. logical axiom](/dictionary/distinctions/tautology-vs-logical-axiom).

Logical axioms are different from [axioms](/dictionary/definitions/axiom) of a particular theory, such as the [group axioms](/dictionary/definitions/group), which are true in some [interpretations](/dictionary/definitions/interpretation-logic) and false in others.
A deduction in the theory includes the axioms of the theory in the set $\Gamma$ of [premises](/dictionary/definitions/premise).

### Entailment

Consider a set $\Gamma$ of [premises](/dictionary/definitions/premise) and a [formula](/dictionary/definitions/formula-logic) $\psi$.
The notation

$$\Gamma \models \psi,$$

read "$\Gamma$ [entails](/dictionary/definitions/entailment) $\psi$," means that $\psi$ is true in every [interpretation](/dictionary/definitions/interpretation-logic) that makes all of the formulas in $\Gamma$ true.
If $\Gamma$ is finite, then $\Gamma \models \psi$ says that the [argument](/dictionary/definitions/argument-logic) with the premises $\Gamma$ and the [conclusion](/dictionary/definitions/conclusion) $\psi$ is [valid](/dictionary/definitions/valid-argument).

The symbols $\vdash$ and $\models$ have different meanings.
The statement $\Gamma \vdash \psi$ is about steps: there is a deduction of $\psi$ from $\Gamma$.
The statement $\Gamma \models \psi$ is about truth, and does not mention any deduction or [rules of inference](/dictionary/definitions/rule-of-inference).
[Soundness](/dictionary/definitions/sound-proof-system) and [completeness](/dictionary/definitions/complete-proof-system) say how the two are related.

### Soundness

If every rule of inference is [sound](/dictionary/definitions/sound-rule-of-inference), then $\Gamma$ entails each formula $\psi$ that is deducible from $\Gamma$:

$$\Gamma \vdash \psi \quad \text{implies} \quad \Gamma \models \psi.$$

To see why the implication holds, consider a deduction $\varphi_1, \varphi_2, \dots, \varphi_k$ of $\psi$ from $\Gamma$ and an interpretation that makes all of the formulas in $\Gamma$ true.
Each formula $\varphi_i$ in the deduction is one of the following:

1. a premise, which is true by the choice of the interpretation,
2. a logical axiom, which is true in every interpretation, or
3. the conclusion of a sound rule of inference, which is true if the earlier formulas used as the premises of the rule are true.

Therefore, going through the deduction in order, every formula is true, including the last formula, $\varphi_k = \psi$.

### Completeness

For [first-order logic](/dictionary/definitions/first-order-logic) with a standard set of rules of inference and logical axioms, the converse also holds: $\Gamma \models \psi$ implies $\Gamma \vdash \psi$, by Gödel's completeness theorem.
That is, every formula that $\Gamma$ entails has a deduction from $\Gamma$.
