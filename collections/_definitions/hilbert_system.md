---
published: false
title: Hilbert System
term: Hilbert system
applies_to: proof systems
synonyms: [Hilbert-style system]
levels:
  undergraduate:
    context: logic
    text: |-
      A _Hilbert system_ is a [proof system](/dictionary/definitions/proof-system) such that each step of a [deduction](/dictionary/definitions/deduction) is one of the following:

      1. a [premise](/dictionary/definitions/premise),
      2. a [logical axiom](/dictionary/definitions/logical-axiom), or
      3. a [formula](/dictionary/definitions/formula-logic) inferred from formulas in earlier steps by a [rule of inference](/dictionary/definitions/rule-of-inference).
properties:
  - |-
    A Hilbert system usually has many [logical axioms](/dictionary/definitions/logical-axiom) and few [rules of inference](/dictionary/definitions/rule-of-inference), often only modus ponens.
---
The definition of a [proof system](/dictionary/definitions/proof-system) in this dictionary describes Hilbert systems.
Other kinds of proof systems, such as [natural deduction](/dictionary/definitions/natural-deduction), have more general rules.

### The deduction theorem

A Hilbert system has no rule for making a temporary assumption.
Instead, the _deduction theorem_ says that, in the standard Hilbert systems for [propositional logic](/dictionary/definitions/propositional-logic), if there is a [deduction](/dictionary/definitions/deduction) of $\psi$ from $\Gamma \cup \setdef{\varphi}$, then there is a deduction of $\varphi \implies \psi$ from $\Gamma$.
The theorem is a fact about the Hilbert system, not a rule that a deduction can use as a step.
