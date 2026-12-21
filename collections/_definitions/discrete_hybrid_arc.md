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
      widget: hybrid-domain
      aspect: 16 / 9
      params:
        jumps: [0, 0, 0]
        T: 0
        check: discrete
      alt: "The hybrid time domain of a hybrid arc φ, in the plane of the ordinary time t and the number of jumps j, and a box that says whether φ is discrete. The reader chooses the number of jumps, from 0 to 4 or infinitely many, and whether the final time T is finite, and drags the jumps and T. At the start, φ jumps three times at the time 0 and never flows: its domain is the points (0, 0), (0, 1), (0, 2), and (0, 3), so φ is discrete. Once T or a jump moves past 0, φ flows, and it is not discrete."
properties:
  - |-
    Every discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [eventually discrete](/dictionary/definitions/eventually-discrete-hybrid-arc).
  - |-
    A discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [complete](/dictionary/definitions/complete-solution) if and only if its domain is $\setdef{0} \times \setdef{0, 1, 2, \dots}$.
  - |-
    Every complete discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is [Zeno](/dictionary/definitions/zeno-solution).
---
A discrete [hybrid arc](/dictionary/definitions/hybrid-arc) is a solution of a difference equation or inclusion written in hybrid time: the sequence $\phi(0, 0), \phi(0, 1), \phi(0, 2), \dots$.
