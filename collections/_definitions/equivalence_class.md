---
published: false
title: Equivalence Class
term: equivalence class
applies_to: elements of a set with an equivalence relation
synonyms: ['$[a]$']
levels:
  high-school:
    text: |-
      Consider a set of objects and a rule for when two of the objects count as the same, such as "two [whole numbers](/dictionary/definitions/whole-numbers) count as the same if they have the same remainder when divided by $3$."
      The _equivalence class_ of an object $a$ is the set of all of the objects that count as the same as $a$.
    caveat: >-
      The rule must be an [equivalence relation](/dictionary/definitions/equivalence-relation): every object counts as the same as itself, and the rule must be symmetric and transitive.
      Otherwise, two "classes" can overlap without being equal.
  undergraduate:
    text: |-
      Consider a set $X$ with an [equivalence relation](/dictionary/definitions/equivalence-relation) $\sim$, and an element $a \in X$.
      The _equivalence class_ of $a$ is the set of elements of $X$ that are equivalent to $a$:

      $$[a] = \setdef{x \in X \suchthat x \sim a}.$$
properties:
  - |-
    Each element belongs to its own equivalence class: $a \in [a]$.
  - |-
    Two equivalence classes are either equal or disjoint, and $[a] = [b]$ exactly when $a \sim b$.
  - |-
    The equivalence classes of $X$ form a partition of $X$.
  - |-
    Each element of an equivalence class is called a _representative_ of the class, and every representative of a class determines the same class.
---
An equivalence class is a subset of $X$.
The set of all of the equivalence classes is the [quotient set](/dictionary/definitions/quotient-set) $X / {\sim}$, which is a set of [subsets](/dictionary/definitions/subset) of $X$.
