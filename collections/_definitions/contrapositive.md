---
published: false
title: Contrapositive
term: contrapositive
applies_to: conditional statements
levels:
  high-school:
    text: |-
      Consider a conditional statement "if $P$, then $Q$."
      The _contrapositive_ of the statement is the statement "if not $Q$, then not $P$," which swaps the hypothesis and the [conclusion](/dictionary/definitions/conclusion) and negates both.
  undergraduate:
    context: logic
    text: |-
      Consider the conditional [formula](/dictionary/definitions/formula-logic) $p \implies q$.
      The _contrapositive_ of $p \implies q$ is the formula

      $$\neg q \implies \neg p.$$
    figure:
      widget: truth-table
      params:
        formula: "(p ⟹ q) ⟺ (¬q ⟹ ¬p)"
        noun: formula
        editable: false
        checks: [equivalent]
      alt: "The truth table that compares p implies q with its contrapositive, not q implies not p. They have the same truth value in every row, so the two formulas are equivalent. The reader can set p and q to true or false and see the value of the formula."
properties:
  - |-
    A conditional statement and its contrapositive are logically equivalent.
  - |-
    The contrapositive of the contrapositive of $p \implies q$ is $p \implies q$.
  - |-
    The contrapositive of a conditional statement is the [converse](/dictionary/definitions/converse-statement) of its [inverse](/dictionary/definitions/inverse-statement).
---
### Proof by contrapositive

To prove "if $P$, then $Q$," it is enough to prove "if not $Q$, then not $P$."
This is useful when "not $Q$" gives more to work with than $P$, as in proving that if $n^2$ is even, then $n$ is even: assuming $n$ is odd, $n = 2k + 1$, gives $n^2 = 4k^2 + 4k + 1$, which is odd.

A proof by contrapositive is different from a proof by contradiction, which assumes $P$ and not $Q$ together and [derives](/dictionary/definitions/derive) a contradiction.
