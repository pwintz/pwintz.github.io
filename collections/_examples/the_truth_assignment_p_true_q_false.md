---
title: 'Giving $p$ the value true and $q$ the value false'
level: high-school
description: |-
  Consider statements built from letters $p$ and $q$ that each stand for a whole statement, such as "$p$ and not $q$" ($p \land \neg q$).
  Giving $p$ the value true and $q$ the value false determines whether each of these statements is true or false.
figure:
  widget: truth-table
  params:
    formula: "p and not q"
    words: true
    formulas:
      - "p and q"
      - "p and not q"
      - "p or q"
      - "p implies q"
      - "q implies p"
      - "p if and only if q"
    start: { p: true, q: false }
    fixed: true
  alt: "The steps that find the value of a formula when p is true and q is false, and the truth table of the formula with the row for these values marked. The reader can choose the formula: p and q, p and not q, p or q, p implies q, q implies p, or p if and only if q. It starts at p and not q, which is true."
is: [truth_assignment]
why:
  truth_assignment: >-
    Giving $p$ the value true and $q$ the value false is a truth assignment, because each of the letters $p$ and $q$ gets exactly one of the values true and false.
---
The same [truth assignment](/dictionary/definitions/truth-assignment) can make one statement true and another statement false.
If $p$ is true and $q$ is false, then

- "$p$ and not $q$" ($p \land \neg q$) is true, because $p$ and "not $q$" are both true, and
- "$p$ implies $q$" ($p \implies q$) is false, because $p$ is true and $q$ is false.

In a [truth table](/dictionary/definitions/truth-table), each row is one truth assignment.
