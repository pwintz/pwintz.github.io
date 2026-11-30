---
title: Truth Assignment
term: truth assignment
applies_to: propositional variables
synonyms: [valuation, truth-value assignment, assignment of truth values]
levels:
  high-school:
    text: |-
      Consider a statement built from letters $p, q, r, \dots$ that each stand for a whole statement, such as $p \land \neg q$ ("$p$ and not $q$").
      A _truth assignment_ gives each of the letters the value true or the value false.
  undergraduate:
    context: propositional logic
    text: |-
      Consider a set $V$ of propositional variables.
      A _truth assignment_ on $V$ is a function

      $$v : V \to \setdef{\text{true}, \text{false}}.$$
properties:
  - |-
    Each truth assignment $v$ on $V$ extends to a unique function $\bar{v}$ that gives each [propositional formula](/dictionary/definitions/propositional-formula) with variables in $V$ a truth value, by the [truth tables](/dictionary/definitions/truth-table) of the [logical connectives](/dictionary/definitions/logical-connective).
    For example, $\bar{v}(p \land \neg q)$ is true if and only if $v(p)$ is true and $v(q)$ is false.
  - |-
    A formula with $n$ propositional variables has $2^n$ truth assignments to its variables, one for each row of its [truth table](/dictionary/definitions/truth-table).
  - |-
    A [propositional formula](/dictionary/definitions/propositional-formula) is a [tautology](/dictionary/definitions/tautology) if every truth assignment makes the formula true, and the formula is [satisfiable](/dictionary/definitions/satisfiable) if some truth assignment makes the formula true.
  - |-
    An [argument](/dictionary/definitions/argument-logic) in [propositional logic](/dictionary/definitions/propositional-logic) is [valid](/dictionary/definitions/valid-argument) if every truth assignment that makes all of the [premises](/dictionary/definitions/premise) true also makes the [conclusion](/dictionary/definitions/conclusion) true.
  - |-
    In [propositional logic](/dictionary/definitions/propositional-logic), a truth assignment plays the role that an [interpretation](/dictionary/definitions/interpretation-logic) plays in [first-order logic](/dictionary/definitions/first-order-logic): a truth assignment gives each [propositional formula](/dictionary/definitions/propositional-formula) a truth value, and an interpretation gives each first-order sentence a truth value.
---
Some logic books call a truth assignment a _valuation_ or an _interpretation_ of the propositional variables.

A truth assignment gives truth values to variables that stand for whole statements.
Giving a value to a variable that stands for an object, such as $x = 5$ in $x > 3$, is a different kind of assignment, used for [predicates](/dictionary/definitions/predicate) and first-order formulas.
