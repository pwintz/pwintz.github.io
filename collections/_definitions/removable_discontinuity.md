---
title: Removable Discontinuity
term: removable discontinuity
applies_to: functions
levels:
  high-school:
    text: |-
      Consider a function $f$ and a point $a$.
      The function $f$ has a _removable discontinuity_ at $a$ if the graph of $f$ approaches a single height as $x$ approaches $a$, but $f(a)$ is a different height or is undefined, so the graph has a hole at $a$.
    figure:
      widget: function-plot
      params:
        x: [-1, 3]
        y: [-0.5, 3.5]
        curves:
          - { f: "0.5 x + 1.5", to: 1, ends: "  )", label: f }
          - { f: "0.5 x + 1.5", from: 1, ends: "( ", same: true }
        points:
          - { at: [1, 0], tick: true, label: a }
          - { at: [1, 0.5], label: 'f(a) = 0.5', label_side: se }
        probe:
          at: 0.5
          from: -1
          to: 3
          snap_to: [1]
          values:
            - { f: "0.5 x + 1.5 - 1.5 (1 - abs(sign(x - 1)))", tex: 'f(x)', on_graph: true }
      alt: "The graph of a function f with a hole at x = a: from both sides of a, the graph approaches the height 2, but f(a) = 0.5. The reader drags x along the horizontal axis, and the point of the graph above x is labeled with f(x), which approaches 2 as x approaches a from either side and is 0.5 at x = a."
  undergraduate:
    text: |-
      Consider a function $f$ defined near a point $a$.
      The function $f$ has a _removable discontinuity_ at $a$ if the [limit](/dictionary/definitions/limit-of-function) $L = \lim_{x \to a} f(x)$ exists and

      $$f(a) \neq L \quad \text{or} \quad f(a) \text{ is undefined}.$$
properties:
  - |-
    Redefining $f(a) = L$ removes the discontinuity: the redefined function is [continuous](/dictionary/definitions/continuous) at $a$.
---
