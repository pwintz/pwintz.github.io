---
published: false
title: Eventually Discrete Hybrid Arc
term: eventually discrete
applies_to: hybrid arcs
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid arc](/dictionary/definitions/hybrid-arc) $\phi$ whose ordinary time is [bounded](/dictionary/definitions/bounded), and let $T = \sup_t \dom \phi$.
      The hybrid arc $\phi$ is _eventually discrete_ if it jumps at the final ordinary time $T$: the set

      $$\dom \phi \cap \bigl( \setdef{T} \times \setdef{0, 1, 2, \dots} \bigr)$$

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
          - { f: "0", from: 0, to: 1, ends: "[]", color: 0 }
          - { f: "1", from: 1, to: 1.8, ends: "[]", color: 0 }
        points:
          - { at: [1.8, 2] }
          - { at: [1.8, 3] }
        segments:
          - { from: [1, 0], to: [1, 1], color: 7, dash: true }
          - { from: [1.8, 1], to: [1.8, 2], color: 7, dash: true }
          - { from: [1.8, 2], to: [1.8, 3], color: 7, dash: true }
      alt: "The hybrid time domain of an eventually discrete hybrid arc: it flows until the ordinary time 1, jumps, flows until the time T = 1.8, and then jumps twice more at T without flowing."
properties:
  - |-
    Every [discrete hybrid arc](/dictionary/definitions/discrete-hybrid-arc) is eventually discrete.
  - |-
    Every [complete](/dictionary/definitions/complete-solution) eventually discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [Zeno](/dictionary/definitions/zeno-solution), and it jumps infinitely often at the ordinary time $T$.
  - |-
    No eventually discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [genuinely Zeno](/dictionary/definitions/genuinely-zeno-hybrid-arc).
---
An eventually discrete [hybrid arc](/dictionary/definitions/hybrid-arc) ends with a burst of jumps at the time $T$, with no flow in between.
If the burst is infinite, the arc is [Zeno](/dictionary/definitions/zeno-solution), but in a trivial way, since its ordinary time stops at $T$ while it keeps jumping.
