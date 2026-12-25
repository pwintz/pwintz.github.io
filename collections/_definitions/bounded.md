---
title: Bounded
term: bounded
applies_to: "sets, sequences, and functions"
levels:
  elementary:
    text: |-
      A set of numbers is _bounded_ if it does not go on forever in either direction: there is some number that every number in the set is smaller than in size.
  high-school:
    context: sets of real numbers
    text: |-
      A set $S$ of [real numbers](/dictionary/definitions/real-number) is _bounded_ if there is a number $M$ such that $\abs{x} \leq M$ for every $x \in S$.
  undergraduate:
    context: metric spaces
    text: |-
      A [subset](/dictionary/definitions/subset) of a [metric space](/dictionary/definitions/metric-space) is _bounded_ if it is contained in some [ball](/dictionary/definitions/ball). A [sequence](/dictionary/definitions/sequence) or function is _bounded_ if its set of values is bounded.
lean_file: Definitions/Bounded
lean:
  elementary:
    - name: IsBoundedSetOfNumbers
      text: |-
        `IsBoundedSetOfNumbers S` says that there is a number `M` such that `|x| < M` for every number `x` in `S`: every number in $S$ is smaller than $M$ in size.
        The numbers are real numbers, of type `ℝ`.
  high-school:
    - name: IsBoundedSetOfReals
      text: |-
        `IsBoundedSetOfReals S` says that there is a number `M` such that $\abs{x} \leq M$ for every $x \in S$, as in the text.
    - name: isBoundedSetOfNumbers_iff_isBoundedSetOfReals
      text: |-
        The elementary level uses $\abs{x} < M$, and the high school level uses $\abs{x} \leq M$.
        The theorem says that the two levels give the same bounded sets: if $\abs{x} \leq M$ for every $x \in S$, then $\abs{x} < M + 1$ for every $x \in S$.
  undergraduate:
    - name: IsBoundedSubset
      text: |-
        `IsBoundedSubset S` says that $S$ is contained in the [open ball](/dictionary/definitions/open-ball) $\setdef{x \suchthat d(x, c) < r}$ for some center $c$ and some radius $r$.
        The text's "some ball" could also be a [closed ball](/dictionary/definitions/closed-ball), but that gives the same bounded sets, because the closed ball of radius $r$ is contained in the open ball of radius $r + 1$.
        Lean allows a radius $r \leq 0$, which gives an empty ball; only the empty set is contained in it, and the empty set is also contained in every ball of positive radius.
    - name: IsBoundedFunction
      text: |-
        `IsBoundedFunction f` says that the set of values of `f`, the set of the points `y` such that `f (t) = y` for some `t`, is bounded.
        A sequence $a_0, a_1, a_2, \dots$ in `X` is a function `a : ℕ → X`, so `IsBoundedFunction a` says that the sequence is bounded.
    - name: isBoundedSetOfReals_iff_isBoundedSubset
      text: |-
        The theorem says that the high school definition is the undergraduate definition for sets of real numbers, where the distance is $d(x, y) = \abs{x - y}$.
    - name: isBoundedSubset_iff_isBounded
      mathlib: [Bornology.IsBounded]
      text: |-
        Mathlib's `Bornology.IsBounded S` says that $S$ is bounded.
        The theorem says that the undergraduate definition agrees with Mathlib's in every metric space with at least one point, which is what `[Nonempty X]` says.
    - name: empty_set_of_empty_space_is_not_isBoundedSubset
      text: |-
        A metric space can have no points, which is what `[IsEmpty X]` says.
        Such a space has no balls, so the undergraduate definition says that its empty set is not bounded.
        Mathlib counts the empty set as bounded in every metric space.
---
