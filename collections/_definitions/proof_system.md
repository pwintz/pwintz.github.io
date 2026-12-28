---
title: Proof System
term: proof system
applies_to: logical systems
synonyms: [deductive system, proof calculus]
levels:
  undergraduate:
    context: logic
    text: |-
      A _proof system_ for a [logic](/dictionary/definitions/logical-system), such as [propositional logic](/dictionary/definitions/propositional-logic) or [first-order logic](/dictionary/definitions/first-order-logic), consists of

      1. a set of [formulas](/dictionary/definitions/formula-logic) of the logic, called the [logical axioms](/dictionary/definitions/logical-axiom), and
      2. a set of [rules of inference](/dictionary/definitions/rule-of-inference).

      The logical axioms and the rules of inference determine which sequences of formulas are [deductions](/dictionary/definitions/deduction).
properties:
  - |-
    A proof system is [sound](/dictionary/definitions/sound-proof-system) if every [formula](/dictionary/definitions/formula-logic) that is deducible from a set $\Gamma$ of formulas is [entailed](/dictionary/definitions/entailment) by $\Gamma$.
    That is,

    $$\Gamma \vdash \psi \quad \text{implies} \quad \Gamma \models \psi.$$
  - |-
    A proof system is [complete](/dictionary/definitions/complete-proof-system) if every [formula](/dictionary/definitions/formula-logic) that is [entailed](/dictionary/definitions/entailment) by a set $\Gamma$ of formulas is deducible from $\Gamma$.
    That is,

    $$\Gamma \models \psi \quad \text{implies} \quad \Gamma \vdash \psi.$$
---
### Equivalent proof systems

Here, a [logic](/dictionary/definitions/logical-system) means a formal language, which determines what the [formulas](/dictionary/definitions/formula-logic) are, together with the [interpretations](/dictionary/definitions/interpretation-logic) of the language and the rules that determine whether each formula is true in each interpretation.
A logic in this sense does not include a proof system, so the same logic can have many proof systems.
For example, [propositional logic](/dictionary/definitions/propositional-logic) has proof systems with different [logical axioms](/dictionary/definitions/logical-axiom).

Two proof systems for a logic are _equivalent_ if, for every set $\Gamma$ of formulas, the same formulas are deducible from $\Gamma$ in both proof systems.
All proof systems for the same logic that are [sound](/dictionary/definitions/sound-proof-system) and [complete](/dictionary/definitions/complete-proof-system) are equivalent, because the formulas that are deducible from $\Gamma$ are exactly the formulas that $\Gamma$ [entails](/dictionary/definitions/entailment).

### Kinds of proof systems

A proof system as defined above is often called a [Hilbert system](/dictionary/definitions/hilbert-system).
Other kinds of proof systems, such as [natural deduction](/dictionary/definitions/natural-deduction), have more general rules.
See [Hilbert system vs. natural deduction](/dictionary/distinctions/hilbert-system-vs-natural-deduction).

### Formal systems

A [formal language](/dictionary/definitions/formal-language) together with a proof system is a [formal system](/dictionary/definitions/formal-system).
