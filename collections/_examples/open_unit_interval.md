---
title: '$(0, 1)$'
level: high-school
figure:
  widget: plane
  aspect: 4 / 1
  params:
    number_line: true
    x: [-0.5, 1.5]
    shapes:
      - { interval: [0, 1], ends: "()" }
  caption: |-
    The interval $(0, 1)$.
  alt: "A number line with the interval from 0 to 1, which excludes both endpoints."
values:
  interior: '$\operatorname{int} (0, 1) = (0, 1)$'
  boundary: '$\partial (0, 1) = \setdef{0, 1}$'
  exterior: '$\operatorname{ext} (0, 1) = (-\infty, 0) \cup (1, \infty)$'
  closure: '$\closureOf{(0, 1)} = [0, 1]$'
is: [
  open_set,
  bounded
]
is_not: [
  closed_set,
  finite_set,
  compact
]
why:
  closure: >-
    The closure of $(0, 1)$ adds its boundary points $0$ and $1$.
  open_set: >-
    The interval $(0, 1)$ is open in $\reals$, because every point of $(0, 1)$ has a small interval around it inside $(0, 1)$.
  closed_set: >-
    The interval $(0, 1)$ is not closed in $\reals$, because the sequence $1/n$ in $(0, 1)$ converges to $0$, which is not in $(0, 1)$.
  interior: >-
    The interior of $(0, 1)$ is $(0, 1)$, because every point of $(0, 1)$ has a small interval around it inside $(0, 1)$; that is, $(0, 1)$ is open.
  boundary: >-
    The boundary of $(0, 1)$ is $\setdef{0, 1}$, because every interval around $0$ or $1$ contains points inside and outside $(0, 1)$.
  exterior: >-
    The exterior of $(0, 1)$ is everything outside $[0, 1]$, because each of those points has a small interval around it that misses $(0, 1)$.
  bounded: >-
    The interval $(0, 1)$ is bounded, because every point $x$ of $(0, 1)$ satisfies $\abs{x} < 1$.
  compact: >-
    $(0, 1)$ is not compact, because it is not closed: the sequence $1/n$ has no limit in $(0, 1)$.
  finite_set: >-
    $(0, 1)$ is not finite, because it contains $1/n$ for every $n \geq 2$.
lean_file: Examples/OpenUnitInterval
lean:
  open_set:
    - name: open_unit_interval_is_open
      text: |-
        `{x : ℝ | 0 < x ∧ x < 1}` is the interval $(0, 1)$, and `IsOpenInMetricSpace` is the undergraduate definition in the [Lean formalization of open set](/dictionary/definitions/open-set#lean), here for the metric space $\reals$ with the distance $\abs{x - y}$; for $\reals = \reals^1$, it is the same as the high school definition.
        The theorem says that $(0, 1)$ is open in $\reals$.
  bounded:
    - name: open_unit_interval_is_bounded
      text: |-
        `IsBoundedSetOfReals` is the high school definition in the [Lean formalization of bounded](/dictionary/definitions/bounded#lean).
        The theorem says that $(0, 1)$ is bounded.
        Its proof uses $M = 1$; the verdict above shows the stronger $\abs{x} < 1$.
---
