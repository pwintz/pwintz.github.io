---
title: Rational Number
term: rational number
applies_to: numbers
levels:
  elementary:
    text: |-
      A _rational number_ is a number that can be written as a [fraction](/dictionary/definitions/fraction) of [whole numbers](/dictionary/definitions/whole-numbers), or the negative of one.
  high-school:
    text: |-
      A _rational number_ is a number that can be written as $p/q$, where $p$ and $q$ are [integers](/dictionary/definitions/integer) and $q \neq 0$.
    # TODO: This figure was more confusing than useful here. It would be more fitting for a page on the decimal representation of numbers.
    # figure:
    #   widget: decimal-expansion
    #   params:
    #     p: 1
    #     q: 7
    #   caption: |-
    #     The decimal expansion of a fraction $p/q$, by long division.
  undergraduate:
    text: |-
      A _rational number_ is an element of $\rationals$, constructed as [equivalence classes](/dictionary/definitions/equivalence-class) of pairs $(p, q)$ of [integers](/dictionary/definitions/integer) such that $q \neq 0$, where $(p, q) \sim (r, s)$ if $p s = q r$.
    figure:
      widget: rational-pairs
      alt: "The pairs of integers whose second entry is not 0, as points of a grid, and two pairs (p, q) and (r, s) that the reader can move. The pairs equivalent to (p, q), which together form one rational number, lie on the line through 0 and (p, q), and are marked. A box works out p s and q r and says whether (p, q) and (r, s) are equivalent: (1, 2) and (3, 6) are, because 1(6) = 2(3)."
properties:
  - |-
    A [real number](/dictionary/definitions/real-number) is rational if and only if its decimal expansion either ends or repeats.
  - |-
    Between every two [real numbers](/dictionary/definitions/real-number) there is a rational number: $\rationals$ is [dense](/dictionary/definitions/dense-set) in $\reals$.
---
