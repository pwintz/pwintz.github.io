---
published: false
title: Tautology
term: tautology
applies_to: propositional formulas
levels:
  high-school:
    text: |-
      Consider a statement built from letters $p, q, r, \dots$ that each stand for a whole statement, such as $p \lor \neg p$ ("$p$ or not $p$").
      The statement is a _tautology_ if the statement is true for every choice of true or false for each of the letters.
    figure:
      widget: truth-table
      params:
        formula: "p ∨ ¬p"
        noun: statement
        checks: [tautology]
      caption: |-
        The truth table of a statement.
  undergraduate:
    context: propositional logic
    text: |-
      A [propositional formula](/dictionary/definitions/propositional-formula) $\varphi$ is a _tautology_ if every [truth assignment](/dictionary/definitions/truth-assignment) on the variables of $\varphi$ makes $\varphi$ true.
      This is written

      $$\models \varphi.$$
    figure:
      widget: truth-table
      params:
        formula: "p ⟹ (q ⟹ p)"
        noun: formula
        checks: [tautology]
      caption: |-
        The truth table of a propositional formula.
properties:
  - |-
    A [propositional formula](/dictionary/definitions/propositional-formula) is a tautology if and only if every row of its [truth table](/dictionary/definitions/truth-table) gives the value true.
  - |-
    Every tautology is [satisfiable](/dictionary/definitions/satisfiable).
  - |-
    A [propositional formula](/dictionary/definitions/propositional-formula) $\varphi$ is a tautology if and only if $\neg \varphi$ is not [satisfiable](/dictionary/definitions/satisfiable).
  - |-
    Replacing each propositional variable of a tautology by a [proposition](/dictionary/definitions/proposition) gives a true proposition.
    For example, the tautology $p \lor \neg p$ gives the true proposition "$7$ is prime or $7$ is not prime."
  - |-
    The [argument](/dictionary/definitions/argument-logic) $p_1, \dots, p_n \;\therefore\; q$ is [valid](/dictionary/definitions/valid-argument) if and only if the formula $(p_1 \land \dots \land p_n) \implies q$ is a tautology.
---
In [first-order logic](/dictionary/definitions/first-order-logic), a formula that is true in every [interpretation](/dictionary/definitions/interpretation-logic) is usually called _valid_ or _logically valid_, and "tautology" is reserved for formulas that are true by their propositional form alone.

In everyday language, a "tautology" is a needless repetition, such as "a free gift"; that meaning is not technical.
