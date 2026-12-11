---
published: false
title: Union vs. Disjoint Union
kind: siblings
areas: [sets]
summary: >
  The union and the disjoint union both combine two sets into one set.
  The [union](/dictionary/definitions/set-union) $A \cup B$ contains each element that is in $A$ or in $B$ once, so an element that is in both sets appears once.
  The [disjoint union](/dictionary/definitions/disjoint-union) $A \sqcup B$ tags each element with the set it came from, so an element that is in both sets appears twice, with different tags. 
figure:
  widget: plane
  aspect: 5 / 2
  params:
    x: [-5.9, 6.7]
    y: [-2.55, 2.45]
    grid: false
    shapes:
      - { disk: [-3.9, 0, 1.4], color: 0, label: 'A', label_at: [-3.9, 1.4], label_side: n }
      - { disk: [-2.5, 0, 1.4], color: 1, label: 'B', label_at: [-2.5, 1.4], label_side: n }
      - { point: [-4.6, 0], color: 6, label: 'a', label_side: n }
      - { point: [-3.2, 0], color: 6, label: 'b', label_side: n }
      - { point: [-1.8, 0], color: 6, label: 'c', label_side: n }
      - { disk: [1.4, 0, 1.4], color: 0, label: '\setdef{1} \times A', label_at: [1.4, 1.4], label_side: n }
      - { disk: [4.7, 0, 1.4], color: 1, label: '\setdef{2} \times B', label_at: [4.7, 1.4], label_side: n }
      - { point: [0.95, 0.45], color: 0, label: '(1, a)', label_side: e }
      - { point: [0.95, -0.45], color: 0, label: '(1, b)', label_side: e }
      - { point: [4.25, 0.45], color: 1, label: '(2, b)', label_side: e }
      - { point: [4.25, -0.45], color: 1, label: '(2, c)', label_side: e }
      - { segment: [[-5.3, -1.75], [-1.1, -1.75]], color: 6, label: 'A \cup B = \setdef{a, b, c}', label_at: [-3.2, -1.75], label_side: s }
      - { segment: [[0, -1.75], [6.1, -1.75]], color: 6, label: 'A \sqcup B = \setdef{(1, a), (1, b), (2, b), (2, c)}', label_at: [3.05, -1.75], label_side: s }
  caption: |-
    The union $A \cup B$ (left) of the sets $A = \setdef{a, b}$ (blue) and $B = \setdef{b, c}$ (orange), and their disjoint union $A \sqcup B$ (right).
  alt: "On the left, overlapping sets A = {a, b} and B = {b, c}, whose union {a, b, c} has the shared element b once. On the right, the disjoint union of A and B, two separate sets {1} × A and {2} × B with the four elements (1, a), (1, b), (2, b), and (2, c), so b appears twice, with different tags."
terms:
  - set_union
  - disjoint_union
examples:
  - example: sets_apple_and_banana
  - example: sets_apple_orange_and_orange_banana
  - example: the_real_line_reals_with_itself
see_also:
  - disjoint_unions
  - set_operations
---
## Notes

- "Disjoint [union](/dictionary/definitions/set-union)" has a second meaning: the ordinary union of two sets that happen to be disjoint.
  For the two meanings, see [Disjoint Union: Union of Disjoint Sets vs. Tagged Union](/dictionary/distinctions/disjoint-unions).
- When $A$ and $B$ are disjoint, $A \sqcup B$ and $A \cup B$ have the same number of elements, and the map $(1, a) \mapsto a$, $(2, b) \mapsto b$ is a bijection between them, so many authors treat them as the same set.
