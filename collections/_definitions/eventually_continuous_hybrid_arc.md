---
published: false
title: Eventually Continuous Hybrid Arc
term: eventually continuous
applies_to: hybrid arcs
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid arc](/dictionary/definitions/hybrid-arc) $\phi$ with finitely many jumps, and let $J = \sup_j \dom \phi$ be its number of jumps.
      The hybrid arc $\phi$ is _eventually continuous_ if it flows after its last jump: the set

      $$\dom \phi \cap \bigl( [0, \infty) \times \setdef{J} \bigr)$$

      contains at least two points.
    figure:
      widget: function-plot
      aspect: 2 / 1
      params:
        var: t
        y_var: j
        x: [-0.4, 4.6]
        y: [-0.5, 3.5]
        curves:
          - { f: "0", from: 0, to: 0.8, ends: "[]", color: 0 }
          - { f: "1", from: 0.8, to: 1.5, ends: "[]", color: 0 }
          - { f: "2", from: 1.5, to: 2.2, ends: "[]", color: 0 }
          - { f: "3", from: 2.2, ends: "[ ", color: 0 }
        segments:
          - { from: [0.8, 0], to: [0.8, 1], color: 7, dash: true }
          - { from: [1.5, 1], to: [1.5, 2], color: 7, dash: true }
          - { from: [2.2, 2], to: [2.2, 3], color: 7, dash: true }
      alt: "The hybrid time domain of an eventually continuous hybrid arc: it flows, jumps at the times 0.8, 1.5, and 2.2, and then flows forever after its last jump, with j = J = 3."
properties:
  - |-
    Every [continuous hybrid arc](/dictionary/definitions/continuous-hybrid-arc) is eventually continuous.
  - |-
    If an eventually continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is [complete](/dictionary/definitions/complete-solution), then its last interval of flow is $[t_J, \infty)$.
  - |-
    No eventually continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is [Zeno](/dictionary/definitions/zeno-solution).
---
Since the last interval of flow $\setdef{t \suchthat (t, J) \in \dom \phi}$ is an interval, containing two points means that it has positive length.
