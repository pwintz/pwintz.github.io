---
title: Proper Subset
term: proper subset
applies_to: pairs of sets
synonyms: [$\subsetneq$]
levels:
  elementary:
    text: |-
      Think of two sets, $A$ and $B$, where everything in $A$ is also in $B$.
      The set $A$ is a _proper subset_ of $B$ if $B$ has at least one thing that $A$ does not.
  high-school:
    text: |-
      Consider two sets $A$ and $B$ such that $A \subseteq B$.
      The set $A$ is a _proper subset_ of $B$ if $A \neq B$, so $B$ has at least one element that is not in $A$.
lean_file: Definitions/ProperSubset
lean:
  elementary:
    - name: IsProperSubsetOf
      text: |-
        `IsProperSubsetOf A B` has two parts, joined by `∧` ("and").
        The first part, `IsSubsetOf A B`, is the elementary definition of a [subset](/dictionary/definitions/subset): everything in $A$ is also in $B$.
        The second part, `∃ x ∈ B, x ∉ A`, says that $B$ has at least one element that $A$ does not have.
        The text assumes the first part when it introduces $A$ and $B$, but the Lean definition states both parts.
  high-school:
    - name: ssubset_iff_subset_and_ne
      mathlib: [HasSSubset.SSubset]
      text: |-
        Mathlib's `A ⊂ B` is the high school definition.
        The theorem says that `A ⊂ B` holds exactly if $A \subseteq B$ and $A \neq B$, as in the text.
        Mathlib defines `A ⊂ B` by a different condition, $A \subseteq B$ and $B \not\subseteq A$, so this theorem needs a proof.
    - name: isProperSubsetOf_iff_ssubset
      text: |-
        The theorem says that the elementary definition is the same as Mathlib's `A ⊂ B`, so the two levels give the same proper subsets.
---
