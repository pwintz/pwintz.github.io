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
      widget: function-plot
      aspect: 2 / 1
      params:
        var: t
        y_var: j
        x: [-0.4, 4.6]
        y: [-0.5, 3.5]
        curves:
          - { f: "0", from: 0, to: 3, ends: "[]", color: 0 }
      alt: "The hybrid time domain of a continuous hybrid arc: the times from 0 to 3, all with j = 0, with no jumps."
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
