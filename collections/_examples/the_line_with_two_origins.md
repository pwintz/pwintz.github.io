---
title: 'The line with two origins'
detail: >-
  Take two copies of the real line and glue them together at every point except $0$, so that each nonzero point $x$ of one copy is identified with the point $x$ of the other.
  The result looks like $\reals$, except that it has two origins, $0_1$ and $0_2$: every neighborhood of $0_1$ and every neighborhood of $0_2$ contain the same small nonzero numbers.
level: graduate
figure:
  widget: separation-axioms
  aspect: 16 / 9
  params: { axiom: none, space: two-origins }
  alt: "The real line with 0 replaced by two origins, and a set S that can be moved. If S contains an origin but not the points of the line near it, then S is not open. Otherwise, S is open."
is: [T1_space]
is_not: [
  hausdorff_space,
  regular_space,
  normal_space,
  metrizable
]
why:
  metrizable: >-
    The line with two origins is not metrizable, because it is not Hausdorff, and every metric space is Hausdorff.
  T1_space: >-
    The line with two origins is T₁, because, for each point $x$, the set $\setdef{x}$ is closed.
  hausdorff_space: >-
    The line with two origins is not Hausdorff, because the two origins cannot be separated by disjoint open sets.
    The line with two origins is why manifolds are required to be Hausdorff.
  regular_space: >-
    The line with two origins is not regular, because every regular space is Hausdorff, but the line with two origins is not Hausdorff.
  normal_space: >-
    The line with two origins is not normal, because $\setdef{0_1}$ and $\setdef{0_2}$ are disjoint closed sets that cannot be separated by disjoint open sets.
---
