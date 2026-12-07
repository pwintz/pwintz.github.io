---
published: false
title: Satisfiable
term: satisfiable
applies_to: propositional formulas
levels:
  high-school:
    text: |-
      Consider a statement built from letters $p, q, r, \dots$ that each stand for a whole statement, such as $p \land \neg q$ ("$p$ and not $q$").
      The statement is _satisfiable_ if some choice of true or false for each of the letters makes the statement true.
    figure:
      widget: truth-table
      params:
        formula: "p ∧ ¬q"
        noun: statement
        checks: [satisfiable]
      caption: |-
        The truth table of a statement.
  undergraduate:
    context: propositional logic
    text: |-
      A [propositional formula](/dictionary/definitions/propositional-formula) $\varphi$ is _satisfiable_ if some [truth assignment](/dictionary/definitions/truth-assignment) on the variables of $\varphi$ makes $\varphi$ true.
      Such a truth assignment is said to _satisfy_ $\varphi$.
    figure:
      widget: truth-table
      params:
        formula: "(p ∨ q) ∧ ¬p"
        noun: formula
        checks: [satisfiable]
      caption: |-
        The truth table of a propositional formula.
properties:
  - |-
    A [propositional formula](/dictionary/definitions/propositional-formula) is satisfiable if and only if some row of its [truth table](/dictionary/definitions/truth-table) gives the value true.
  - |-
    Every [tautology](/dictionary/definitions/tautology) is satisfiable, but a satisfiable formula need not be a tautology: $p \land \neg q$ is satisfiable and is not a tautology.
  - |-
    A [propositional formula](/dictionary/definitions/propositional-formula) $\varphi$ is satisfiable if and only if $\neg \varphi$ is not a [tautology](/dictionary/definitions/tautology).
  - |-
    A set of [propositional formulas](/dictionary/definitions/propositional-formula) is satisfiable if some [truth assignment](/dictionary/definitions/truth-assignment) makes every formula in the set true.
  - |-
    Deciding whether a [propositional formula](/dictionary/definitions/propositional-formula) is satisfiable is the Boolean satisfiability problem (SAT), the first problem shown to be NP-complete (the Cook–Levin theorem).
---
A formula that is not satisfiable is called _unsatisfiable_, and in [propositional logic](/dictionary/definitions/propositional-logic) it is also called a _contradiction_.

In [first-order logic](/dictionary/definitions/first-order-logic), a [sentence](/dictionary/definitions/sentence-logic) is satisfiable if some [interpretation](/dictionary/definitions/interpretation-logic) makes the sentence true.
