---
title: '$0$, for the set $S = (0, 1]$'
level: high-school
figure:
  widget: plane
  aspect: 3 / 1
  params:
    number_line: true
    x: [-0.5, 1.5]
    y: [-0.3, 0.75]
    shapes:
      - { interval: [0, 1], ends: "(]", label: "S" }
      - { interval: [-0.7, 0], ends: " ]", height: 0.3, color: 2, label: "lower bounds", words: true }
      - { point: [0, 0], open: true, color: 1, label: "0" }
  caption: |-
    The set $S = (0, 1]$ (blue), the number $0$ (orange), and the lower bounds of $S$, the numbers $x \leq 0$ (green, continuing to the left).
  alt: "A number line with the interval S from 0 to 1, which excludes 0 and includes 1, the number 0, and the lower bounds of S, which are the numbers less than or equal to 0."
is: [
  lower_bound,
  infimum,
  limit_point,
  adherent_point
]
is_not: [
  minimum,
  minimal_element,
  isolated_point
]
why:
  lower_bound: >-
    The number $0$ is a lower bound of $S = (0, 1]$, because $0 \leq x$ for every $x \in S$.
    The number $0$ is not the only lower bound: every number less than $0$ is also a lower bound of $S$.
  infimum: >-
    The number $0$ is the infimum of $S = (0, 1]$, because $0$ is a lower bound of $S$, and no number larger than $0$ is a lower bound: every $\varepsilon > 0$ is larger than the element $\min(\varepsilon/2, 1)$ of $S$.
  minimum: >-
    The number $0$ is not the minimum of $S = (0, 1]$, because $0 \notin S$; the set $S$ has no minimum.
  minimal_element: >-
    The number $0$ is not a minimal element of $S = (0, 1]$, because $0 \notin S$.
  limit_point: >-
    The number $0$ is a limit point of $S = (0, 1]$, because, for every $\varepsilon > 0$, the interval $(-\varepsilon, \varepsilon)$ contains points of $S$ other than $0$, such as $\min(\varepsilon/2, 1)$.
  adherent_point: >-
    The number $0$ is an adherent point of $S = (0, 1]$, because points of $S$ come arbitrarily close to $0$.
  isolated_point: >-
    The number $0$ is not an isolated point of $S = (0, 1]$, because $0$ does not belong to $S$.
---
