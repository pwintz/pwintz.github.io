---
published: false
title: Lexicographic Order
term: lexicographic order
applies_to: words and products of ordered sets
synonyms: [dictionary order, lexicographical order]
levels:
  elementary:
    context: words
    text: |-
      The _lexicographic order_ is the order of the words in a dictionary.
      To compare two words, find the first place where the words have different letters.
      The word whose letter in that place comes earlier in the alphabet comes first.

      For example, "cart" comes before "cat," because the first letters that are different are "r" and "t," and "r" comes before "t" in the alphabet.
    caveat: |-
      If a word is the beginning of a longer word, such as "car" and "carpet," then the shorter word comes first.
  high-school:
    context: pairs of numbers
    text: |-
      Consider two pairs of [real numbers](/dictionary/definitions/real-number), $(x_1, y_1)$ and $(x_2, y_2)$.
      In the _lexicographic order_, $(x_1, y_1) \leq (x_2, y_2)$ if one of the following is true:

      1. $x_1 < x_2$, or
      2. $x_1 = x_2$ and $y_1 \leq y_2$.

      For example, $(1, 4) \leq (3, 2)$, because $1 < 3$.
      The second numbers matter only if the first numbers are equal, as in $(1, 2) \leq (1, 4)$.
  undergraduate:
    text: |-
      Consider [partially ordered sets](/dictionary/definitions/ordered-set) $X$ and $Y$.
      The _lexicographic order_ on $X \times Y$ is the [relation](/dictionary/definitions/relation) $\leq$ such that, for all $(x_1, y_1)$ and $(x_2, y_2)$ in $X \times Y$, $(x_1, y_1) \leq (x_2, y_2)$ if and only if one of the following is true:

      1. $x_1 < x_2$, or
      2. $x_1 = x_2$ and $y_1 \leq y_2$.
  graduate:
    context: products of families
    text: |-
      Consider a [well-ordered set](/dictionary/definitions/well-ordered-set) $I$ and an [indexed family](/dictionary/definitions/indexed-family) $\family{X_i}_{i \in I}$ of [partially ordered sets](/dictionary/definitions/ordered-set).
      The _lexicographic order_ on the product $\prod_{i \in I} X_i$ is the [partial order](/dictionary/definitions/ordered-set) $\leq$ such that, for every two different elements $x = \family{x_i}_{i \in I}$ and $y = \family{y_i}_{i \in I}$ of the product,

      $$x \leq y \quad \text{if and only if} \quad x_j < y_j, \text{ where } j = \min \setdef{i \in I \suchthat x_i \neq y_i}.$$

      The [minimum](/dictionary/definitions/minimum) $j$ exists because $I$ is well-ordered.
properties:
  - |-
    The lexicographic order is a [partial order](/dictionary/definitions/ordered-set).
  - |-
    If $X$ and $Y$ are [totally ordered](/dictionary/definitions/totally-ordered-set), then $X \times Y$ with the lexicographic order is totally ordered.
  - |-
    If $X$ and $Y$ are [well-ordered](/dictionary/definitions/well-ordered-set), then $X \times Y$ with the lexicographic order is well-ordered.
  - |-
    If $(x_1, y_1) \leq (x_2, y_2)$ in the [product order](/dictionary/definitions/product-order), then $(x_1, y_1) \leq (x_2, y_2)$ in the lexicographic order.
---
### Words of different lengths

The words in a dictionary have different lengths, so dictionaries use one more rule.
If a word is the beginning of a longer word, then the shorter word comes first.
For example, "car" comes before "cart."
With this rule, the set of all finite lists of letters is [totally ordered](/dictionary/definitions/totally-ordered-set), but it is not [well-ordered](/dictionary/definitions/well-ordered-set) if the alphabet has at least two letters.
See [this example](/dictionary/examples/all-words-made-of-the-letters-a-and-b-in-dictionary-order).

The _shortlex order_ compares the lengths of the words first, and uses the lexicographic order only for words of the same length.
If the alphabet is finite, then the shortlex order is a well-order.

### Numbers as words

If numbers are compared as words, digit by digit, then "10" comes before "9," because the digit "1" comes before "9."
This is why some programs list the file "image10" before the file "image9."

### The order of the components matters

The lexicographic order compares the first components first.
The _colexicographic order_ compares the last components first, and is a different order.

For example, sorting dates lexicographically puts them in the order of time if they are written with the year first, such as "2026-12-29," but not if they are written with the month first, such as "12-29-2026."

### Sets that have no supremum

In $\reals$, every nonempty set that is [bounded](/dictionary/definitions/bounded) above has a [supremum](/dictionary/definitions/supremum).
This statement is false in $\reals^2$ with the lexicographic order.
See [this example](/dictionary/examples/reals-2-with-the-lexicographic-order).
