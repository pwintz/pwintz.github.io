---
title: Oscillating Discontinuity
term: oscillating discontinuity
applies_to: functions
synonyms: [oscillatory discontinuity]
levels:
  high-school:
    text: |-
      Consider a function $f$ defined near a point $a$.
      The function $f$ has an _oscillating discontinuity_ at $a$ if $f$ stays [bounded](/dictionary/definitions/bounded) near $a$, but $f(x)$ keeps swinging between different values as $x$ approaches $a$ from at least one side, so the one-sided limit from that side does not exist.
    figure:
      widget: function-plot
      params:
        x: [-1, 3]
        y: [-0.5, 3.5]
        curves:
          - { f: "sin(0.2/(x - 1)) + 1.5", label: f, samples: 10000 }
        points:
          - { at: [1, 0], tick: true, label: a }
        probe:
          at: 0.5
          from: -1
          to: 3
          values:
            - { f: "sin(0.2/(x - 1)) + 1.5", tex: 'f(x)', on_graph: true }
      alt: "The graph of a function f that swings between the heights 0.5 and 2.5 faster and faster from both sides as x approaches a. The reader drags x along the horizontal axis, and the point of the graph above x is labeled with f(x), which keeps jumping between 0.5 and 2.5 as x approaches a, instead of settling at one height."
    # TODO: Add an undergraduate level.
properties:
  - |-
    The derivative of $x^2 \sin(1/x)$ (with value $0$ at $0$) has an oscillating discontinuity at $0$; by Darboux's theorem, an oscillating discontinuity is the only [kind of discontinuity](/dictionary/distinctions/types-of-discontinuities) that a derivative can have.
---
