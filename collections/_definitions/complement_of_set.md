---
title: Complement of a Set
term: complement
applies_to: sets
levels:
  high-school:
    context: a set $X$
    text: |-
      Consider a set $A$ whose elements are all in $X$.
      The _complement_ of $A$ is the set of elements of $X$ that are not in $A$.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: complement
        numbers: [1, 2, 3, 4, 5, 6]
      caption: |-
        The set $X$ (the rectangle), a set $A$ (the disk), the complement $A^c$ (shaded), and the numbers $1$ to $6$ in $X$. Drag the numbers and $A$.
      alt: "A Venn diagram of a set A inside a set X, highlighting the complement of A, with the numbers 1 to 6 placed inside and outside A. The numbers can be moved, and the elements of A and of its complement are listed and change to match."
  undergraduate:
    context: a set $X$
    text: |-
      Consider a [subset](/dictionary/definitions/subset) $A \subseteq X$.
      The _complement_ of $A$ is

      $$A^c = X \setdiff A = \setdef{x \in X \suchthat x \notin A}.$$
---
The complement of $A$ depends on the set $X$ that contains $A$.
Some texts write the complement as $\overline{A}$ or $A^\prime$, which can be confused with the closure and the derived set of $A$.
For $\reals$ with the cofinite [topology](/dictionary/definitions/topology), the complement of a set $A \subseteq \reals$ is $\reals \setdiff A$.
