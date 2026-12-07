---
published: false
title: Logical Connective
term: logical connective
applies_to: statements
synonyms: [connective, connectives, logical operator]
levels:
  high-school:
    text: |-
      A _logical connective_ is a word or symbol that combines true/false statements into a new true/false statement. 
      Examples include "not," "and," "or," and "if … then," such as how "and" combines "$7$ is prime" and "$7$ is odd" into a new statement, "$7$ is prime and $7$ is odd."
    figure:
      widget: truth-table
      params:
        formula: "p ∧ q"
        noun: statement
        steps: false
      caption: |-
        The truth table of a statement built with a connective.
  undergraduate:
    context: logic
    text: |-
      A _logical connective_ is a symbol that builds a formula from one or more formulas such that the truth value of the new formula is determined by the truth values of its parts.
      The standard connectives of classical [propositional logic](/dictionary/definitions/propositional-logic) are

      1. negation $\neg p$ ("not $p$"),
      2. conjunction $p \land q$ ("$p$ and $q$"),
      3. disjunction $p \lor q$ ("$p$ or $q$"),
      4. implication $p \implies q$ ("if $p$, then $q$"), and
      5. the biconditional $p \iff q$ ("$p$ if and only if $q$").
    figure:
      widget: truth-table
      params:
        formula: "p ⟹ q"
        noun: formula
        steps: false
      caption: |-
        The truth table of a formula built with a connective.
properties:
  - |-
    Each connective is described by a [truth table](/dictionary/definitions/truth-table), which lists the truth value of the new formula for each combination of truth values of its parts.
  - |-
    In logic, "or" is inclusive: $p \lor q$ is true when $p$ and $q$ are both true.
  - |-
    The implication $p \implies q$ is true whenever $p$ is false.
  - |-
    The five standard connectives are a convention, not a requirement: negation and conjunction alone can express every connective, because $p \lor q$ has the same truth table as $\neg(\neg p \land \neg q)$, $p \implies q$ has the same truth table as $\neg(p \land \neg q)$, and $p \iff q$ has the same truth table as $(p \implies q) \land (q \implies p)$.
    Some texts add other connectives, such as exclusive or.
---
