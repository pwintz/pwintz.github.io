---
title: Open Set
term: open set
applies_to: subsets of a space
levels:
  elementary:
    context: subsets of $\reals$
    text: |-
      For all [real numbers](/dictionary/definitions/real-number) $a$ and $b$ such that $a < b$, the interval of numbers strictly between $a$ and $b$ is called an open interval, and is written $(a, b)$. 

  high-school:
    context: subsets of $\reals^n$
    text: |-
      Consider a set $U$ of points on the number line, in the plane, or in space.
      The set $U$ is _open_ if every point of $U$ has a small [ball](/dictionary/definitions/ball) around it that lies entirely inside $U$.

  undergraduate:
    context: metric spaces
    text: |-
      Consider a set $U$ in a [metric space](/dictionary/definitions/metric-space).
      The set $U$ is _open_ if, for every point $x \in U$, there is an $\varepsilon > 0$ such that

      $$B(x, \varepsilon) \subseteq U,$$

      where $B(x, \varepsilon)$ is the [open ball](/dictionary/definitions/open-ball) of radius $\varepsilon$ around $x$.
  graduate:
    context: topological spaces
    text: |-
      Consider a set $X$ with a [topology](/dictionary/definitions/topology) $\mathcal{T}$.
      A set $U \subseteq X$ is _open_ if $U \in \mathcal{T}$.
properties:
  - |-
    Every [union](/dictionary/definitions/set-union) of open sets is open, and every [intersection](/dictionary/definitions/set-intersection) of finitely many open sets is open.
    An intersection of infinitely many open sets need not be open: the intersection of the intervals $(-1/n, 1/n)$ is $\setdef{0}$.
  - |-
    A set is open if and only if it equals its [interior](/dictionary/definitions/interior), and if and only if it contains none of its [boundary](/dictionary/definitions/boundary) points.
lean_file: Definitions/OpenSet
lean:
  elementary:
    - name: openInterval
      text: |-
        `openInterval a b` is the set of the real numbers `x` such that `a < x ∧ x < b`, which is the open interval $(a, b)$.
        The text defines $(a, b)$ only when $a < b$, but Lean defines `openInterval a b` for all real numbers `a` and `b`, and it is the empty set when $a \geq b$.
    - name: openInterval_is_open
      mathlib: [IsOpen]
      text: |-
        The elementary level defines open intervals, not open sets in general.
        The theorem says that every open interval is open in the sense of the higher levels.
  high-school:
    - name: IsOpenInEuclideanSpace
      text: |-
        `IsOpenInEuclideanSpace U` says that for every point `x` of `U`, there is a radius $r > 0$ such that the ball $\setdef{y \suchthat d(y, x) < r}$ is contained in $U$.
        `EuclideanSpace ℝ (Fin n)` is $\reals^n$ with the usual distance; the number line, the plane, and space are $\reals^1$, $\reals^2$, and $\reals^3$.
        The text's "small ball" is a ball whose radius $r$ is positive.
  undergraduate:
    - name: IsOpenInMetricSpace
      text: |-
        `IsOpenInMetricSpace U` says that for every point `x` of `U`, there is an $\varepsilon > 0$ such that the open ball $B(x, \varepsilon) = \setdef{y \suchthat d(y, x) < \varepsilon}$ is contained in $U$, as in the text.
    - name: isOpenInEuclideanSpace_iff
      text: |-
        The theorem says that the high school definition is the undergraduate definition for $\reals^n$.
        Lean accepts it with the proof `Iff.rfl`, because the two definitions state the same condition.
  graduate:
    - name: isOpenInMetricSpace_iff_isOpen
      mathlib: [IsOpen, TopologicalSpace]
      text: |-
        Mathlib's `IsOpen U` is the graduate definition.
        Mathlib describes the topology $\mathcal{T}$ on $X$ by the condition `IsOpen`, which says which sets are in $\mathcal{T}$, so $U \in \mathcal{T}$ is written `IsOpen U`.
        The theorem says that in a metric space, whose topology comes from its distance, the undergraduate definition agrees with `IsOpen U`.
---
Being open depends on the surrounding space: $[0, 1)$ is not open in $\reals$, but it is open as a [subset](/dictionary/definitions/subset) of the space $[0, \infty)$.
