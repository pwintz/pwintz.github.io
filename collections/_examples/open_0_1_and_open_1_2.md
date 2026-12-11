---
title: '$(0, 1)$ and $(1, 2)$'
level: graduate
figure:
  widget: plane
  aspect: 3 / 1
  params:
    number_line: true
    x: [-0.5, 2.5]
    y: [-0.45, 0.9]
    shapes:
      - { interval: [0, 1], ends: "()", height: 0.25, label: "(0, 1)" }
      - { interval: [1, 2], ends: "()", height: 0.25, color: 1, label: "(1, 2)" }
  caption: |-
    The intervals $(0, 1)$ (blue) and $(1, 2)$ (orange).
  alt: "The intervals from 0 to 1 and from 1 to 2 on a number line, each without its endpoints, so that neither contains the number 1 where they meet."
is: [separated_sets]
why:
  separated_sets: >-
    $(0, 1)$ and $(1, 2)$ are separated, because neither contains a point of the closure of the other.
---
