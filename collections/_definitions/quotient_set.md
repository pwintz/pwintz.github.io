---
published: false
title: Quotient Set
term: quotient set
applies_to: sets with an equivalence relation
synonyms: ['$X / {\sim}$']
levels:
  high-school:
    text: |-
      Consider a set of objects and a rule for when two of the objects count as the same, such as "two [whole numbers](/dictionary/definitions/whole-numbers) count as the same if they have the same remainder when divided by $3$."
      The rule sorts the objects into groups of objects that count as the same.
      The _quotient set_ is the set of those groups, in which each group is a single element.
  undergraduate:
    text: |-
      Consider a set $X$ with an [equivalence relation](/dictionary/definitions/equivalence-relation) $\sim$.
      The _quotient set_ of $X$ by $\sim$ is the set of the [equivalence classes](/dictionary/definitions/equivalence-class) of the elements of $X$:

      $$X / {\sim} = \setdef{[a] \suchthat a \in X}.$$
properties:
  - |-
    The map $\pi : X \to X / {\sim}$ defined by $\pi(a) = [a]$, called the _quotient map_, is [surjective](/dictionary/definitions/surjective).
  - |-
    The quotient set is a partition of $X$.
  - |-
    The quotient set has at most as many elements as $X$.
    The quotient set has exactly as many elements as $X$ when $\sim$ is equality.
  - |-
    A function $f$ on $X$ defines a function on $X / {\sim}$ by $[a] \mapsto f(a)$ exactly when $f(a) = f(b)$ for all $a$ and $b$ such that $a \sim b$, which is called being _well defined_ on the classes.
---
When $X$ has more structure, such as a group operation, a [topology](/dictionary/definitions/topology), or the operations of a [vector space](/dictionary/definitions/vector-space), the quotient set can inherit that structure, and it is then called a _quotient group_, a _quotient space_, and so on.
Some authors say "quotient space" even for a set with no other structure.
