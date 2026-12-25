---
published: false
title: Converse (of a Conditional Statement)
term: converse
applies_to: conditional statements
levels:
  high-school:
    text: |-
      Consider a conditional statement "if $P$, then $Q$."
      The _converse_ of the statement is the statement "if $Q$, then $P$," which swaps the hypothesis and the [conclusion](/dictionary/definitions/conclusion).
  undergraduate:
    context: logic
    text: |-
      Consider the conditional [formula](/dictionary/definitions/formula-logic) $p \implies q$.
      The _converse_ of $p \implies q$ is the formula

      $$q \implies p.$$
    figure:
      widget: truth-table
      params:
        formula: "(p ⟹ q) ⟺ (q ⟹ p)"
        noun: formula
        editable: false
        checks: [equivalent]
      alt: "The truth table that compares p implies q with its converse, q implies p. They have different truth values when exactly one of p and q is true, so the two formulas are not equivalent. The reader can set p and q to true or false and see the value of the formula."
properties:
  - |-
    A conditional statement and its converse are not logically equivalent: one can be true while the other is false.
  - |-
    The converse of a conditional statement is logically equivalent to its [inverse](/dictionary/definitions/inverse-statement).
  - |-
    A conditional and its converse are both true if and only if the biconditional $p \iff q$ is true.
---
### The converse of a theorem

When a theorem says "if $P$, then $Q$," its converse is a separate claim that needs its own proof, and it is often false.
A theorem whose converse is also true is stated as "$P$ if and only if $Q$."

### The converse of a relation

The _converse_ of a [relation](/dictionary/definitions/relation) $R$ is the relation $\setdef{(y, x) \suchthat (x, y) \in R}$, which reverses the order of each pair.
The converse of "is less than" is "is greater than."
The two uses of the word agree: the converse of the statement "if $x$ is related to $y$ by $R$, then $\dots$" reverses the roles of $x$ and $y$.
