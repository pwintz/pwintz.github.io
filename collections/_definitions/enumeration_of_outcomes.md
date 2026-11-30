---
published: false
title: Enumeration (of Outcomes)
term: enumeration (of outcomes)
applies_to: random experiments
synonyms: [listing the sample space]
levels:
  elementary:
    text: |-
      Think of something whose result is up to chance, like tossing two coins.
      An _enumeration_ of the outcomes is a list of every way that it can turn out, with each way listed once.
  high-school:
    text: |-
      Consider a random experiment with finitely many outcomes.
      An _enumeration_ of the outcomes of the experiment is a list of the outcomes in which every outcome of the experiment appears exactly once.
properties:
  - |-
    If the outcomes in an enumeration are equally likely, then the [probability](/dictionary/definitions/probability) of an event is the number of outcomes in the event divided by the number of outcomes in the list:

    $$P(A) = \frac{\abs{A}}{\abs{\Omega}}.$$
  - |-
    A systematic order, such as a table, a tree, or alphabetical order, helps an enumeration avoid missing outcomes or listing an outcome twice.
  - |-
    Counting rules, such as the multiplication principle, count the outcomes without listing them, which is needed when there are too many outcomes to list.
---
An enumeration is useful for computing probabilities only when the outcomes in the list are equally likely, and whether they are depends on how the outcomes are described.
For two tossed coins, the list "two heads, one head and one tail, two tails" names every result, but its three results are not equally likely.

In set theory, an _enumeration_ of a [countable](/dictionary/definitions/countable) set is a sequence that lists each of its elements, such as a bijection from the natural numbers to the set.
