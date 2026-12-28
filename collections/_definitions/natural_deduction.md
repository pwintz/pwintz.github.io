---
published: false
title: Natural Deduction
term: natural deduction
applies_to: proof systems
levels:
  undergraduate:
    context: logic
    text: |-
      _Natural deduction_ is a kind of [proof system](/dictionary/definitions/proof-system) such that

      1. a [deduction](/dictionary/definitions/deduction) may make a temporary assumption, which is a [formula](/dictionary/definitions/formula-logic) that is used as if it were a [premise](/dictionary/definitions/premise), and
      2. some rules _discharge_ a temporary assumption, which means that the formula inferred by the rule does not depend on the assumption.
properties:
  - |-
    Natural deduction usually has no [logical axioms](/dictionary/definitions/logical-axiom).
  - |-
    Most rules come in pairs for each [logical connective](/dictionary/definitions/logical-connective): an _introduction rule_, which infers a formula with the connective, and an _elimination rule_, which infers a formula from a formula with the connective.
---
The introduction rule for $\implies$ is written

$$\frac{\begin{matrix} [\varphi] \\ \vdots \\ \psi \end{matrix}}{\varphi \implies \psi}.$$

The rule says that if $\psi$ is deduced from the temporary assumption $\varphi$, then $\varphi \implies \psi$ may be inferred.
The brackets mean that the rule discharges the assumption $\varphi$.
The elimination rule for $\implies$ is [modus ponens](/dictionary/examples/modus-ponens).

A rule that discharges an assumption is not a [rule of inference](/dictionary/definitions/rule-of-inference) as defined in this dictionary, because the rule uses a whole [deduction](/dictionary/definitions/deduction) instead of a list of formulas.

The introduction and elimination rules, together with the rule that every formula may be inferred from a contradiction, give [intuitionistic propositional logic](/dictionary/definitions/intuitionistic-propositional-logic).
Adding a rule for inferring $\varphi$ from $\neg \neg \varphi$ gives classical [propositional logic](/dictionary/definitions/propositional-logic).
