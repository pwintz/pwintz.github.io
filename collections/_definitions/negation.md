---
published: false
title: Negation
term: negation
applies_to: statements and formulas
synonyms: [logical negation, '$\neg p$']
levels:
  high-school:
    text: |-
      The _negation_ of a statement $P$ is the statement "not $P$," which is true when $P$ is false and false when $P$ is true.
      For example, the negation of "$7$ is prime" is "$7$ is not prime."
  undergraduate:
    context: logic
    text: |-
      The _negation_ of a [formula](/dictionary/definitions/formula-logic) $p$ is the formula $\neg p$, built with the [logical connective](/dictionary/definitions/logical-connective) "not," whose truth value is the opposite of the truth value of $p$ under every [truth assignment](/dictionary/definitions/truth-assignment).
    figure:
      widget: truth-table
      params:
        formula: "¬p"
        noun: formula
        steps: false
        editable: false
      alt: "The truth table of not p: when p is true, not p is false, and when p is false, not p is true. The reader can set p to true or false and see the value of not p."
properties:
  - |-
    The negation of the negation of $p$ is equivalent to $p$: $\neg \neg p \iff p$.
  - |-
    De Morgan's laws: $\neg (p \land q) \iff (\neg p \lor \neg q)$ and $\neg (p \lor q) \iff (\neg p \land \neg q)$.
  # !! This property is worded in a confusing way. The mixture of words and math make it sound like "$p \implies q$ is equivalent to $p \land \neg q$" because it's not clear that the words are qualifying the mathematical statement.
  # - |-
  #   The negation of the conditional $p \implies q$ is equivalent to $p \land \neg q$.
  - |-
    The negation of $\forall x \, P(x)$ is equivalent to $\exists x \, \neg P(x)$, and the negation of $\exists x \, P(x)$ is equivalent to $\forall x \, \neg P(x)$.
---
### Negating a conditional

The negation of "if $P$, then $Q$" is not a conditional statement: it is "$P$ and not $Q$," which says that the conditional fails in a particular case.
The statement "if $P$, then not $Q$" is a different statement, and so is the [inverse](/dictionary/definitions/inverse-statement) "if not $P$, then not $Q$."
See [Negation vs. Converse vs. Inverse vs. Contrapositive](/dictionary/distinctions/negation-vs-converse-vs-inverse-vs-contrapositive).

### Negation and opposites

The negation of a statement is not the same as its opposite in everyday speech.
The negation of "every swan is white" is "some swan is not white," not "every swan is not white."
