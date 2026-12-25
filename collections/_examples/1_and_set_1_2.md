---
title: '$1$ and $\setdef{1, 2}$'
level: elementary
is: [element_of]
is_not: [
  subset,
  proper_subset
]
why:
  element_of: >-
    The number $1$ is an element of $\setdef{1, 2}$, because $1$ is listed in the set.
  subset: >-
    The number $1$ is not a subset of $\setdef{1, 2}$, because $1$ is not a set of elements of $\setdef{1, 2}$.
  proper_subset: >-
    The number $1$ is not a proper subset of $\setdef{1, 2}$, because $1$ is not a set of elements of $\setdef{1, 2}$; the set $\setdef{1}$ is a proper subset of $\setdef{1, 2}$.
lean_file: Examples/Number_1_AndSet_1_2
lean:
  element_of:
    - name: one_mem_set_1_2
      text: |-
        The theorem says that $1 \in \setdef{1, 2}$, where $\setdef{1, 2}$ is a set of natural numbers.
  subset:
    - text: |-
        Lean cannot state that $1$ is a subset of $\setdef{1, 2}$.
        In `1 ⊆ ({1, 2} : Set ℕ)`, both sides must be sets of natural numbers, but `1` is a natural number, so Lean rejects the statement before any proof.
        In Lean, an element of a set and a subset of the set have different types, so Lean does not confuse them.
        (If Mathlib's pointwise notation is turned on, then `1` can mean the set $\setdef{1}$, which is a subset of $\setdef{1, 2}$.)
  proper_subset:
    - text: |-
        For the same reason, Lean cannot state that $1$ is a proper subset of $\setdef{1, 2}$.
---
