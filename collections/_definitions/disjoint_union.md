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
      Consider an [indexed family](/dictionary/definitions/indexed-family) of sets $\family{A_i}_{i \in I}$.
      The _disjoint union_ of $\family{A_i}_{i \in I}$ is 

      $$\bigsqcup_{i \in I} A_i = \bigcup_{i \in I} \bigl(\setdef{i} \times A_i\bigr).$$

      Each index $i$ acts as a tag for the elements of $A_i$. 
      As a result, if there are two sets $A_i$ and $A_j$ ($i \neq j$) that both contain the same element $x$, then $\bigsqcup_{i \in I} A_i$ contains two distinct copies of $x$, tagged as $(i, x)$ and $(j, x)$.  
  # graduate:
  #   context: category theory
  #   text: |-
  #     Consider two sets $A$ and $B$ in the category of sets.
  #     Their _disjoint union_ is the coproduct: a set $A \sqcup B$ with injections $A \to A \sqcup B$ and $B \to A \sqcup B$ such that every pair of functions $A \to C$ and $B \to C$ factors uniquely through it.
---
For two sets $A$ and $B$, the index set $I = \setdef{1, 2}$ gives the disjoint union $A \sqcup B = (\setdef{1} \times A) \cup (\setdef{2} \times B)$.
