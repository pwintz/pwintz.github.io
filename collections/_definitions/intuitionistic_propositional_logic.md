---
published: false
title: Intuitionistic Propositional Logic
term: intuitionistic propositional logic
synonyms: [constructive propositional logic]
applies_to: logical systems
levels:
  high-school:
    text: |-
      _Intuitionistic propositional logic_ is the logic of combining whole statements with "not," "and," "or," and "if … then," in which a statement counts as true only if the statement has a proof.

      For example, "$p$ or not $p$" counts as true only if there is a proof of $p$ or a proof of "not $p$."
  undergraduate:
    context: logic
    text: |-
      _Intuitionistic propositional logic_ is the [logical system](/dictionary/definitions/logical-system) whose formulas are the [propositional formulas](/dictionary/definitions/propositional-formula), where a formula is true only if the formula has a proof, in the following sense:

      1. a proof of $\varphi \land \psi$ is a proof of $\varphi$ together with a proof of $\psi$,
      2. a proof of $\varphi \lor \psi$ is a proof of $\varphi$ or a proof of $\psi$, together with which of the two is proved,
      3. a proof of $\varphi \implies \psi$ is a method that turns every proof of $\varphi$ into a proof of $\psi$, and
      4. a proof of $\neg \varphi$ is a method that turns every proof of $\varphi$ into a proof of a contradiction.
    caveat: |-
      The words "proof" and "method" are not defined precisely here.
      The graduate level uses interpretations instead, which make the definition precise.
  graduate:
    context: logic
    text: |-
      _Intuitionistic propositional logic_ is the [logical system](/dictionary/definitions/logical-system) whose formulas are the [propositional formulas](/dictionary/definitions/propositional-formula) and whose interpretations are the _Kripke models_.
      A Kripke model is a nonempty set $W$, whose elements are called _states_, with a [partial order](/dictionary/definitions/ordered-set) $\leq$, together with a choice of the states at which each propositional variable is true, such that if a variable is true at $w$ and $w \leq v$, then the variable is true at $v$.
      The truth of the other formulas at a state $w \in W$ is given by the following rules:

      1. $\varphi \land \psi$ is true at $w$ if $\varphi$ and $\psi$ are both true at $w$,
      2. $\varphi \lor \psi$ is true at $w$ if $\varphi$ is true at $w$ or $\psi$ is true at $w$,
      3. $\varphi \implies \psi$ is true at $w$ if $\psi$ is true at every $v \geq w$ such that $\varphi$ is true at $v$, and
      4. $\neg \varphi$ is true at $w$ if there is no $v \geq w$ such that $\varphi$ is true at $v$.

      A formula is true in the Kripke model if the formula is true at every state.
properties:
  - |-
    Every formula that is valid in intuitionistic propositional logic is a [tautology](/dictionary/definitions/tautology), but some tautologies, such as $p \lor \neg p$, are not valid in intuitionistic propositional logic.
  - |-
    If $\varphi \lor \psi$ is valid in intuitionistic propositional logic, then $\varphi$ is valid or $\psi$ is valid.
  - |-
    Adding the axiom scheme $\alpha \lor \neg \alpha$, called the _law of excluded middle_, to a [complete](/dictionary/definitions/complete-proof-system) [proof system](/dictionary/definitions/proof-system) for intuitionistic propositional logic gives a complete proof system for classical [propositional logic](/dictionary/definitions/propositional-logic).
---
A formula is called _valid_ in a logic if the formula is true in every interpretation.

The rules at the undergraduate level are called the _Brouwer–Heyting–Kolmogorov interpretation_.

The states of a Kripke model can be thought of as stages of knowledge: $w \leq v$ means that $v$ is a possible later stage, at which everything known at $w$ is still known.
If the model has only one state, the rules are the same as the [truth tables](/dictionary/definitions/truth-table) of classical [propositional logic](/dictionary/definitions/propositional-logic).
