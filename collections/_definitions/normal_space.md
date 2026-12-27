---
title: Normal Space
term: normal
applies_to: topological spaces
synonyms: [T₄]
levels:
  graduate:
    context: topology
    text: |-
      Consider a [T₁](/dictionary/definitions/t1-space) [topological space](/dictionary/definitions/topological-space) $X$.
      The space $X$ is _normal_ if, for every two [disjoint](/dictionary/definitions/disjoint-sets) [closed sets](/dictionary/definitions/closed-set) $A$ and $B$ in $X$, there exist [open sets](/dictionary/definitions/open-set) $U$ and $V$ such that

      $$A \subseteq U, \quad B \subseteq V, \quad \text{and} \quad U \cap V = \emptyset.$$
    figure:
      widget: separation-axioms
      aspect: 16 / 9
      params:
        axiom: normal
        choice_label: "Topological Space:"
        choices_framed: true
        choices:
          - label: "Euclidean plane"
            description: 'The space $X$ is $\reals^2$ with the standard topology.'
            space: plane
          - label: "K-topology"
            description: 'The space $X$ is $\reals$ with the topology in which a set is open if it is a union of sets in the form of open intervals $(a, b)$ or $(a, b) \setdiff K$, where $K = \setdef{1, 1/2, 1/3, \dots}$. The set $K$ is closed in $X$. The open set $U$ contains $0$, and the open set $V$ contains an interval around each point of $K$.'
            space: k-topology
          - label: "Line with two origins"
            description: 'The space $X$ is the real line with $0$ replaced by two points, $0_1$ and $0_2$. An open set that contains $0_1$ or $0_2$ also contains every nonzero number close enough to $0$.'
            space: two-origins
      alt: "Two disjoint closed sets A and B in the plane, and disjoint open sets U and V that contain them, for every position where A and B are disjoint. If A and B are moved so that they overlap, then U and V overlap, and a warning says that A and B are not disjoint. In the K-topology on the real line, A contains only 0 and B is the set K of the numbers 1, 1/2, 1/3, and so on. For every size of U around 0 and of the intervals of V around the points of K, U and V intersect near some point 1/n. In the line with two origins, A contains only the first origin and B contains only the second origin, but every open set U that contains the first origin and every open set V that contains the second origin intersect near 0, for every size of U and V."
properties:
  - |-
    Every normal space is [Hausdorff](/dictionary/definitions/hausdorff-space).
  - |-
    Every [metric space](/dictionary/definitions/metric-space) is normal.
  - |-
    Every [compact](/dictionary/definitions/compact) Hausdorff space is normal.
---
Some authors do not require a normal space to be [T₁](/dictionary/definitions/t1-space).
Many of these authors call a space "T₄" if the space is both normal and T₁.

A regular space is not necessarily normal.
For example, the Sorgenfrey plane, which is $\reals^2$ with the topology in which a set is open if it is a union of rectangles $[a, b) \times [c, d)$, is regular but not normal.
