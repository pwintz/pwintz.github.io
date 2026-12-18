---
published: false
title: Discrete Hybrid Arc
term: discrete (hybrid arc)
applies_to: hybrid arcs
synonyms: [purely discrete hybrid arc]
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid arc](/dictionary/definitions/hybrid-arc) $\phi$ whose [hybrid time domain](/dictionary/definitions/hybrid-time-domain) $\dom \phi$ contains at least two points.
      The hybrid arc $\phi$ is _discrete_ if it never flows, so all of its jumps happen at the ordinary time $0$:

      $$\dom \phi \subseteq \setdef{0} \times \setdef{0, 1, 2, \dots}.$$
    figure:
      widget: function-plot
      aspect: 2 / 1
      params:
        var: t
        y_var: j
        x: [-0.4, 4.6]
        y: [-0.5, 3.5]
        points:
          - { at: [0, 0] }
          - { at: [0, 1] }
          - { at: [0, 2] }
          - { at: [0, 3] }
        segments:
          - { from: [0, 0], to: [0, 1], color: 7, dash: true }
          - { from: [0, 1], to: [0, 2], color: 7, dash: true }
          - { from: [0, 2], to: [0, 3], color: 7, dash: true }
      alt: "The hybrid time domain of a discrete hybrid arc that jumps three times: the points (0, 0), (0, 1), (0, 2), and (0, 3), all at the ordinary time 0."
properties:
  - |-
    Every discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [eventually discrete](/dictionary/definitions/eventually-discrete-hybrid-arc).
  - |-
    A discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [complete](/dictionary/definitions/complete-solution) if and only if its domain is $\setdef{0} \times \setdef{0, 1, 2, \dots}$.
  - |-
    Every complete discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [Zeno](/dictionary/definitions/zeno-solution).
---
A discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is a solution of a difference equation or inclusion written in hybrid time: the sequence $\phi(0, 0), \phi(0, 1), \phi(0, 2), \dots$.
