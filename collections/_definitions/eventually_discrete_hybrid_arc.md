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
      widget: hybrid-domain
      aspect: 16 / 9
      params:
        jumps: [1, 1.8, 1.8]
        T: 1.8
        check: eventually_discrete
      alt: "The hybrid time domain of a hybrid arc φ, in the plane of the ordinary time t and the number of jumps j, and a box that says whether φ is eventually discrete. The reader chooses the number of jumps, from 0 to 4 or infinitely many, and whether the final time T is finite, and drags the jumps and T. At the start, φ flows until the time 1, jumps, flows until its final time T = 1.8, and then jumps twice at T, so φ is eventually discrete. Without a jump at T, or with T = ∞, φ is not eventually discrete."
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
