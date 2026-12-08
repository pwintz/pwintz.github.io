---
title: Subset
term: subset
applies_to: pairs of sets
synonyms: [$\subseteq$]
levels:
  elementary:
    text: |-
      A set $A$ is a _subset_ of a set $B$ if everything in $A$ is also in $B$. For example, the set of golden retrivers is a subset of the set of dogs, and dogs are a subset of all animals.
  high-school:
    text: |-
      $A$ is a _subset_ of $B$, written $A \subseteq B$, if every element of $A$ is also an element of $B$.
    figure:
      widget: venn
      aspect: 16 / 9
      params:
        show: subset
        a: [-0.3, 0, 0.9]
        b: [0.2, 0, 1.7]
      caption: |-
        Sets $A$ and $B$ (the disks), and whether $A \subseteq B$. Drag $A$ and $B$.
      alt: "A small disk A inside a larger disk B in a rectangle, which can be dragged so that part of A, shaded in vermillion, sticks out of B."
properties:
  - |-
    Every set is a subset of itself, and the [empty set](/dictionary/definitions/empty-set) is a subset of every set.
  - |-
    $A = B$ if and only if $A \subseteq B$ and $B \subseteq A$.
---
The symbol $\subset$ is ambiguous: some authors use it to mean $\subseteq$, and others use it to mean [proper subset](/dictionary/definitions/proper-subset) ($\subsetneq$).
