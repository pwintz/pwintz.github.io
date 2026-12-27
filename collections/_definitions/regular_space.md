---
title: Regular Space
term: regular
applies_to: topological spaces
synonyms: [T₃]
levels:
  graduate:
    context: topology
    text: |-
      Consider a [T₁](/dictionary/definitions/t1-space) [topological space](/dictionary/definitions/topological-space) $X$.
      The space $X$ is _regular_ if, for every [closed set](/dictionary/definitions/closed-set) $C$ in $X$ and every point $x \in X \setdiff C$, there exist [open sets](/dictionary/definitions/open-set) $U$ and $V$ such that

      $$x \in U, \quad C \subseteq V, \quad \text{and} \quad U \cap V = \emptyset.$$
    figure:
      widget: separation-axioms
      aspect: 16 / 9
      params:
        axiom: regular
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
            description: 'The space $X$ is $\reals$ with the topology in which a set is open if it is a union of sets in the form of open intervals $(a, b)$ or $(a, b) \setdiff K$, where $K = \setdef{1, 1/2, 1/3, \dots}$. The set $K$ is closed in $X$. The open set $U$ contains $0$, and the open set $V$ contains an interval around each point of $K$.'
            space: k-topology
          - label: "Line with two origins"
            description: 'The space $X$ is the real line with $0$ replaced by two points, $0_1$ and $0_2$. An open set that contains $0_1$ or $0_2$ also contains every nonzero number close enough to $0$.'
            space: two-origins
      alt: "A point x and a closed set C in the plane that does not contain x, and disjoint open sets U and V that contain them, for every position where x is not in C. If x is moved into C, then U and V overlap, and a warning says that x is in C. In the Sorgenfrey plane, U is a square whose lower left corner is x and that contains no points of C, and V is everything outside of U. In the K-topology on the real line, x is 0 and C is the set K of the numbers 1, 1/2, 1/3, and so on. For every size of U around 0 and of the intervals of V around the points of K, U and V intersect near some point 1/n. In the line with two origins, x is the first origin and C contains only the second origin, but every open set U that contains the first origin and every open set V that contains the second origin intersect near 0, for every size of U and V."
properties:
  - |-
    Every regular space is [Hausdorff](/dictionary/definitions/hausdorff-space).
  - |-
    Every [normal](/dictionary/definitions/normal-space) space is regular.
  - |-
    Every [metric space](/dictionary/definitions/metric-space) is regular.
  - |-
    Every [subspace](/dictionary/definitions/subspace-topology) of a regular space is regular.
---
Some authors do not require a regular space to be [T₁](/dictionary/definitions/t1-space).
Many of these authors call a space "T₃" if the space is both regular and T₁.
