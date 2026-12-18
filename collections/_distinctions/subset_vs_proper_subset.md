---
published: false
title: Subset vs. Proper Subset
kind: hierarchy
areas: [sets]
summary: >
  A set $A$ is contained in a set $B$ if every element of $A$ is an element of $B$.
  A [subset](/dictionary/definitions/subset) of $B$ can be $B$ itself, but a [proper subset](/dictionary/definitions/proper-subset) of $B$ leaves out at least one element of $B$.
  So $A$ is a proper subset of $B$ if $A \subseteq B$ and $A \neq B$.
relation: proper subset ⇒ subset
terms:
  - subset
  - proper_subset
examples_note: >-
  Each row is a pair.
  Is the first set a(n) ___ the second?
examples:
  - example: set_1_and_set_1_2
  - example: set_1_2_and_set_1_2
  - example: empty_set_and_set_1_2
  - example: set_1_and_set_set_1_2
see_also:
  - element_of_vs_subset
---
## The symbol ⊂

The symbol $\subset$ is ambiguous: some authors use it for [subset](/dictionary/definitions/subset) ($\subseteq$), and others use it for [proper subset](/dictionary/definitions/proper-subset) ($\subsetneq$).
The symbols $\subseteq$ and $\subsetneq$ have only one meaning each, so they are clearer.
Similarly, $\supset$ can mean $\supseteq$ or $\supsetneq$.

## Every set is a subset of itself

Every set $B$ is a subset of itself, but no set is a proper subset of itself.
The [empty set](/dictionary/definitions/empty-set) is a subset of every set, and it is a proper subset of every set except itself.
