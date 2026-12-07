---
published: false
title: Truth Table
term: truth table
applies_to: propositional formulas
levels:
  high-school:
    text: |-
      Consider a statement built from letters $p, q, r, \dots$ that each stand for a whole statement, such as $p \land \neg q$ ("$p$ and not $q$").
      The _truth table_ of the statement is a table with one row for each way of making each letter true or false, which lists in each row the truth value of the statement.
    figure:
      widget: truth-table
      params:
        formula: "p ∧ ¬q"
        noun: statement
      caption: |-
        The truth table of a statement.
  undergraduate:
    context: propositional logic
    text: |-
      Consider a [propositional formula](/dictionary/definitions/propositional-formula) $\varphi$ with the propositional variables $p_1, \dots, p_n$.
      The _truth table_ of $\varphi$ is the table with one row for each of the $2^n$ [truth assignments](/dictionary/definitions/truth-assignment) on $p_1, \dots, p_n$, which lists in each row the values of $p_1, \dots, p_n$ and the truth value of $\varphi$ under that truth assignment.
    figure:
      widget: truth-table
      params:
        formula: "(p ∨ q) ∧ ¬r"
        noun: formula
      caption: |-
        The truth table of a propositional formula.
properties:
  - |-
    A [propositional formula](/dictionary/definitions/propositional-formula) is a [tautology](/dictionary/definitions/tautology) if and only if every row of its truth table gives the value true.
  - |-
    A [propositional formula](/dictionary/definitions/propositional-formula) is [satisfiable](/dictionary/definitions/satisfiable) if and only if some row of its truth table gives the value true.
  - |-
    Two [propositional formulas](/dictionary/definitions/propositional-formula) with the same variables are logically equivalent if and only if they have the same truth table.
  - |-
    The truth table of a [logical connective](/dictionary/definitions/logical-connective) defines the connective.
    For example, the truth table of $p \land q$ has the value true only in the row where $p$ and $q$ are both true:

    $$\begin{array}{cc|c}
    p & q & p \land q \\ \hline
    \text{true} & \text{true} & \text{true} \\
    \text{true} & \text{false} & \text{false} \\
    \text{false} & \text{true} & \text{false} \\
    \text{false} & \text{false} & \text{false}
    \end{array}$$
  - |-
    The truth table of a formula with $n$ variables has $2^n$ rows, so checking a formula by its truth table takes a number of steps that grows exponentially with $n$.
---
Truth tables often write $\mathrm{T}$ and $\mathrm{F}$, or $1$ and $0$, for true and false.
