---
title: Jump Discontinuity
term: jump discontinuity
applies_to: functions
levels:
  high-school:
    text: |-
      Consider a function $f$ and a point $a$.
      The function $f$ has a _jump discontinuity_ at $a$ if the graph of $f$ approaches one height from the left of $a$ and a different height from the right of $a$, so the graph jumps at $a$.
    figure:
      widget: function-plot
      params:
        x: [-1, 3]
        y: [-0.5, 3.5]
        curves:
          - { f: "0.5 x + 2", to: 1, ends: "  )", label: f }
          - { f: "0.5 x", from: 1, ends: "[ ", same: true }
        points:
          - { at: [1, 0], tick: true, label: a }
          - { at: [1, 0.5], label: 'f(a) = 0.5', label_side: se }
        probe:
          at: 0.5
          from: -1
          to: 3
          values:
            - { f: "0.5 x + 2 - 2 (sign(x - 1) + 2 - abs(sign(x - 1)))/2", tex: 'f(x)', on_graph: true }
      alt: "The graph of a function f that jumps at x = a: to the left of a, the graph rises toward the height 2.5, and to the right of a, it starts at the height 0.5. The reader drags x along the horizontal axis, and the point of the graph above x is labeled with f(x), which approaches 2.5 as x approaches a from the left and 0.5 as x approaches a from the right."
  undergraduate:
    text: |-
      Consider a function $f$ defined near a point $a$.
      The function $f$ has a _jump discontinuity_ at $a$ if the [left limit](/dictionary/definitions/left-limit) and the [right limit](/dictionary/definitions/right-limit) at $a$ both exist and

      $$\lim_{x \to a^{-}} f(x) \neq \lim_{x \to a^{+}} f(x).$$
properties:
  - |-
    The [derivative](/dictionary/definitions/ordinary-derivative) of a function cannot have a jump discontinuity, by Darboux's theorem. 
    
    - A [monotone function](/dictionary/definitions/monotonic-function) has no discontinuities other than jump discontinuities.
---
