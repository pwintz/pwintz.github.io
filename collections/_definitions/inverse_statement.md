---
published: false
title: Inverse (of a Conditional Statement)
term: inverse
applies_to: conditional statements
levels:
  high-school:
    text: |-
      Consider a conditional statement "if $P$, then $Q$."
      The _inverse_ of the statement is the statement "if not $P$, then not $Q$," which negates the hypothesis and the [conclusion](/dictionary/definitions/conclusion).
  undergraduate:
    context: logic
    text: |-
      Consider the conditional [formula](/dictionary/definitions/formula-logic) $p \implies q$.
      The _inverse_ of $p \implies q$ is the formula

      $$\neg p \implies \neg q.$$
    figure:
      widget: truth-table
      params:
        formula: "(p ⟹ q) ⟺ (¬p ⟹ ¬q)"
        noun: formula
        editable: false
        checks: [equivalent]
      alt: "The truth table that compares p implies q with its inverse, not p implies not q. They have different truth values when exactly one of p and q is true, so the two formulas are not equivalent. The reader can set p and q to true or false and see the value of the formula."
properties:
  - |-
    A conditional statement and its inverse are not logically equivalent.
  - |-
    The inverse of a conditional statement is logically equivalent to its [converse](/dictionary/definitions/converse-statement), because the inverse is the [contrapositive](/dictionary/definitions/contrapositive) of the converse.
---
The inverse of a statement is not its [negation](/dictionary/definitions/negation).
The negation of "if $P$, then $Q$" is "$P$ and not $Q$," which is true exactly when the original statement is false, while the inverse can be true or false regardless of whether the original statement is true.

The word "inverse" here has nothing to do with an [inverse function](/dictionary/definitions/inverse-function) or an [inverse element](/dictionary/definitions/inverse-element).
