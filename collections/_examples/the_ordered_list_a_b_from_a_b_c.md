---
title: 'The ordered list $(A, B)$ of $2$ of the letters $A$, $B$, and $C$'
level: high-school
is: [permutation]
is_not: [combination]
why:
  permutation: >-
    The ordered list $(A, B)$ is a permutation of $2$ of the letters $A$, $B$, and $C$, because it lists $2$ different letters in order.
    The list $(B, A)$ is a different permutation.
  combination: >-
    The ordered list $(A, B)$ is not a combination, because a combination has no order; the combination $\setdef{A, B}$ corresponds to both $(A, B)$ and $(B, A)$.
figure:
  widget: selections
  aspect: 16 / 9
  params:
    n: 3
    k: 2
    show: both
    highlight_list: [A, B]
  caption: |-
    The permutations and the combinations of $2$ of the letters $A$, $B$, and $C$, with the permutation $(A, B)$ highlighted.
  alt: "Three gray groups, one per combination of 2 of the letters A, B, and C, each with a round bag above two rows of boxes; the row A, B is outlined."
---
