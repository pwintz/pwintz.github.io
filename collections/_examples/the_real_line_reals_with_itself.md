---
title: 'The real line $\reals$ combined with itself'
level: undergraduate
values:
  set_union: '$\reals \cup \reals = \reals$'
  disjoint_union: '$\reals \sqcup \reals = (\setdef{1} \times \reals) \cup (\setdef{2} \times \reals)$'
why:
  set_union: >-
    The union of $\reals$ with itself is $\reals$, because each real number is in $\reals$, and the union contains it once.
  disjoint_union: >-
    The disjoint union of $\reals$ with itself is two copies of the real line, because each real number $x$ appears twice, as $(1, x)$ and as $(2, x)$.
lean_file: Examples/RealLineWithItself
lean:
  set_union:
    - name: union_of_reals_with_itself
      text: |-
        `Set.univ : Set ℝ` is the set of all real numbers, $\reals$.
        The theorem says that $\reals \cup \reals = \reals$.
---
