---
title: Disjoint Union
term: disjoint union (tagged)
applies_to: sets
synonyms: [tagged union, coproduct of sets, $\bigsqcup$]
levels:
  high-school:
    text: |-
      Consider two sets $A$ and $B$.
      The _disjoint union_ of $A$ and $B$ is the set

      $$A \sqcup B = (\setdef{1} \times A) \cup (\setdef{2} \times B).$$

      The value $1$ acts as a tag for the elements of $A$, and $2$ tags the elements of $B$, so the elements of $A$ and $B$ are kept distinct in $A \sqcup B$.
    figure:
      widget: disjoint-union
      params:
        sets: { a: [a, b], b: [b, c], others: [d] }
      alt: "At the top, overlapping sets A and B, with elements that the reader can drag in and out of them; at the start, A = {a, b}, B = {b, c}, and d is in neither. Below them, the disjoint union of A and B as two separate sets, {1} × A and {2} × B, containing the pairs (1, x) for the elements x of A and (2, x) for the elements x of B, so an element in both A and B appears twice, with different tags. The labels of A and B list their elements, and their union and their disjoint union are written out below the sets."
  undergraduate:
    text: |-
      Consider two sets $A$ and $B$, which may overlap.
      The _disjoint union_ of $A$ and $B$ is a set that combines $A$ and $B$ while keeping the elements of $A$ apart from the elements of $B$:

      $$A \sqcup B = (\setdef{1} \times A) \cup (\setdef{2} \times B),$$

      so each element is tagged with the set it came from.
  # graduate:
  #   context: category theory
  #   text: |-
  #     Consider two sets $A$ and $B$ in the category of sets.
  #     Their _disjoint union_ is the coproduct: a set $A \sqcup B$ with injections $A \to A \sqcup B$ and $B \to A \sqcup B$ such that every pair of functions $A \to C$ and $B \to C$ factors uniquely through it.
---
