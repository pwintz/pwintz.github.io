---
title: Hausdorff Space
term: Hausdorff
applies_to: topological spaces
synonyms: [T₂]
levels:
  graduate:
    context: topology
    text: |-
      Consider a [topological space](/dictionary/definitions/topological-space) $X$.
      The space $X$ is _Hausdorff_ if, for every two distinct points $x$ and $y$ in $X$, there exist an [open neighborhood](/dictionary/definitions/open-neighborhood) $U$ of $x$ and an open neighborhood $V$ of $y$ such that $U$ and $V$ are [disjoint](/dictionary/definitions/disjoint-sets):

      $$U \cap V = \emptyset.$$
    figure:
      widget: separation-axioms
      aspect: 16 / 9
      params:
        axiom: hausdorff
        choice_label: "Topological Space:"
        choices_framed: true
        choices:
          - label: "Euclidean plane"
            description: 'The space $X$ is $\reals^2$ with the standard topology.'
            space: plane
          - label: "Sorgenfrey plane"
            description: 'The space $X$ is $\reals^2$ with the topology in which a set is open if it is a union of rectangles $[a, b) \times [c, d)$, which contain their left and bottom edges.'
            space: sorgenfrey
          - label: "K-topology"
            description: 'The space $X$ is $\reals$ with the topology in which a set is open if it is a union of sets in the form of open intervals $(a, b)$ or $(a, b) \setdiff K$, where $K = \setdef{1, 1/2, 1/3, \dots}$.'
            space: k-topology
          - label: "Line with two origins"
            description: 'The space $X$ is the real line with $0$ replaced by two points, $0_1$ and $0_2$. An open set that contains $0_1$ or $0_2$ also contains every nonzero number close enough to $0$.'
            space: two-origins
      alt: "Two points x and y in the plane, and disjoint open sets U and V that contain them, for every position where x and y are distinct. If x is moved onto y, then U and V overlap, and a warning says that x and y are not distinct. In the Sorgenfrey plane, U and V are disjoint squares whose lower left corners are x and y. In the K-topology on the real line, U and V are disjoint open intervals around x and y. In the line with two origins, x and y are the two origins, but every open set U that contains the first origin and every open set V that contains the second origin intersect near 0, for every size of U and V."
properties:
  - |-
    Every Hausdorff space is [T₁](/dictionary/definitions/t1-space).
  - |-
    Every [metric space](/dictionary/definitions/metric-space) is Hausdorff.
  - |-
    In a Hausdorff space, each [sequence](/dictionary/definitions/sequence) has at most one limit.
  - |-
    In a Hausdorff space, every [compact](/dictionary/definitions/compact) set is [closed](/dictionary/definitions/closed-set).
---
