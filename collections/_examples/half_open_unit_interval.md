---
title: '$[0, 1)$, as a subset of $\reals$'
level: high-school
figure:
  widget: plane
  aspect: 4 / 1
  params:
    number_line: true
    x: [-0.5, 1.5]
    shapes:
      - { interval: [0, 1], ends: "[)" }
  caption: |-
    The interval $[0, 1)$.
  alt: "A number line with the interval from 0 to 1, which includes 0 and excludes 1."
is: [borel_set]
is_not: [
  open_set,
  closed_set
]
values:
  interior: '$\operatorname{int} [0, 1) = (0, 1)$'
  boundary: '$\partial [0, 1) = \setdef{0, 1}$'
  exterior: '$\operatorname{ext} [0, 1) = (-\infty, 0) \cup (1, \infty)$'
  closure: '$\closureOf{[0, 1)} = [0, 1]$'
why:
  closure: >-
    The closure of $[0, 1)$ is $[0, 1]$, because the closure adds the boundary point $1$ that $[0, 1)$ is missing.
  open_set: >-
    The interval $[0, 1)$ is not open in $\reals$, because every interval around $0$ contains negative numbers.
  closed_set: >-
    The interval $[0, 1)$ is not closed in $\reals$, because it does not contain its boundary point $1$.
  borel_set: >-
    The interval $[0, 1)$ is a Borel set, because it is the intersection of the open set $(-1, 1)$ and the closed set $[0, \infty)$.
  boundary: >-
    The boundary of $[0, 1)$ is $\setdef{0, 1}$, because every interval around $0$ or $1$ contains points inside and outside of $[0, 1)$.
    The boundary contains $1$ even though $[0, 1)$ does not, and $0$ even though $[0, 1)$ does.
  interior: >-
    The interior of $[0, 1)$ is $(0, 1)$, because every point of $(0, 1)$ has a small interval around it within $[0, 1)$.
lean_file: Examples/HalfOpenUnitInterval
lean:
  open_set:
    - name: half_open_unit_interval_is_not_open
      text: |-
        `{x : ℝ | 0 ≤ x ∧ x < 1}` is the interval $[0, 1)$, and `IsOpenInMetricSpace` is the undergraduate definition in the [Lean formalization of open set](/dictionary/definitions/open-set#lean), here for the metric space $\reals$ with the distance $\abs{x - y}$; for $\reals = \reals^1$, it is the same as the high school definition.
        The theorem says that $[0, 1)$ is not open in $\reals$.
        Its proof uses the point $0$: for every $\varepsilon > 0$, the negative number $-\varepsilon/2$ is within $\varepsilon$ of $0$ but is not in $[0, 1)$.
---
