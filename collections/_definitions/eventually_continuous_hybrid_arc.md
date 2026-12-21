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
      widget: hybrid-domain
      aspect: 16 / 9
      params:
        jumps: [0.8, 1.5, 2.2]
        T: inf
        check: eventually_continuous
      alt: "The hybrid time domain of a hybrid arc φ, in the plane of the ordinary time t and the number of jumps j, and a box that says whether φ is eventually continuous. The reader chooses the number of jumps, from 0 to 4 or infinitely many, and whether the final time T is finite, and drags the jumps and T. At the start, φ jumps at the times 0.8, 1.5, and 2.2, and then flows forever after its last jump, so φ is eventually continuous. With its last jump at its final time T, or with infinitely many jumps, φ is not eventually continuous."
properties:
  - |-
    Every [continuous hybrid arc](/dictionary/definitions/continuous-hybrid-arc) is eventually continuous.
  - |-
    If an eventually continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is [complete](/dictionary/definitions/complete-solution), then its last interval of flow is $[t_J, \infty)$.
  - |-
    No eventually continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is [Zeno](/dictionary/definitions/zeno-solution).
---
Since the last interval of flow $\setdef{t \suchthat (t, J) \in \dom \phi}$ is an interval, containing two points means that it has positive length.
