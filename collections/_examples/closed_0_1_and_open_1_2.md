---
published: false
title: '$[0, 1]$ and $(1, 2)$'
level: graduate
figure:
  widget: plane
  aspect: 3 / 1
  params:
    number_line: true
    x: [-0.5, 2.5]
    y: [-0.45, 0.9]
    shapes:
      - { interval: [0, 1], ends: "[]", height: 0.25, label: "[0, 1]" }
      - { interval: [1, 2], ends: "()", height: 0.25, color: 1, label: "(1, 2)" }
  caption: |-
    The intervals $[0, 1]$ (blue) and $(1, 2)$ (orange).
  alt: "The interval from 0 to 1 with its endpoints and the interval from 1 to 2 without its endpoints, on a number line. The first contains the number 1, which is a limit point of the second."
is_not: [separated_sets]
why:
  separated_sets: >-
    $[0, 1]$ and $(1, 2)$ are disjoint, but not separated, because $1 \in [0, 1]$ is in the closure of $(1, 2)$.
---
