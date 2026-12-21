---
published: false
title: Continuous Hybrid Arc
term: continuous (hybrid arc)
applies_to: hybrid arcs
synonyms: [purely continuous hybrid arc]
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid arc](/dictionary/definitions/hybrid-arc) $\phi$ whose [hybrid time domain](/dictionary/definitions/hybrid-time-domain) $\dom \phi$ contains at least two points.
      The hybrid arc $\phi$ is _continuous_ if it never jumps:

      $$\dom \phi \subseteq [0, \infty) \times \setdef{0}.$$
    figure:
      widget: hybrid-domain
      aspect: 16 / 9
      params:
        jumps: []
        T: 3
        check: continuous
      alt: "The hybrid time domain of a hybrid arc φ, in the plane of the ordinary time t and the number of jumps j, and a box that says whether φ is continuous. The reader chooses the number of jumps, from 0 to 4 or infinitely many, and whether the final time T is finite, and drags the jumps and T. At the start, φ never jumps: its domain is the times from 0 to 3, all with j = 0, so φ is continuous. With a jump, φ is not continuous, and with no jumps and T = 0, its domain is the single point (0, 0), so φ is not continuous either."
properties:
  - |-
    Every continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is [eventually continuous](/dictionary/definitions/eventually-continuous-hybrid-arc).
  - |-
    A continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is [complete](/dictionary/definitions/complete-solution) if and only if its domain is $[0, \infty) \times \setdef{0}$.
  - |-
    No continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is [Zeno](/dictionary/definitions/zeno-solution).
---
A continuous [hybrid arc](/dictionary/definitions/hybrid-arc) is a solution of a [differential equation](/dictionary/definitions/differential-equation) or inclusion written in hybrid time: $\phi(t, 0)$ for $t$ in an interval.

"Continuous" here describes the domain, not the values: the function $t \mapsto \phi(t, 0)$ of a hybrid arc is [continuous](/dictionary/definitions/continuous) by the definition of a hybrid arc, whether or not the arc ever jumps.
Some authors say _purely continuous_ to avoid the confusion.
