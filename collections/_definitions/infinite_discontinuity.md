---
title: Infinite Discontinuity
term: infinite discontinuity
applies_to: functions
levels:
  high-school:
    text: |-
      Consider a function $f$ and a point $a$.
      The function $f$ has an _infinite discontinuity_ at $a$ if the graph of $f$ shoots up or down without [bound](/dictionary/definitions/bounded) as $x$ approaches $a$ from at least one side, so the graph has a vertical asymptote at $x = a$.
    figure:
      widget: function-plot
      params:
        x: [-1, 3]
        y: [-0.5, 3.5]
        curves:
          - { f: "0.5/(x - 1) + 1.5", to: 1 }
          - { f: "0.5/(x - 1) + 1.5", from: 1, label: f, same: true }
        segments:
          - { from: [1, -0.5], to: [1, 3.5], color: 6, dash: true }
        points:
          - { at: [1, 0], tick: true, label: a }
        probe:
          at: 1.5
          from: -1
          to: 3
          values:
            - { f: "0.5/(x - 1) + 1.5", tex: 'f(x)', on_graph: true }
      alt: "The graph of a function f with a vertical asymptote at x = a: as x approaches a from the left, the graph drops without bound, and as x approaches a from the right, it rises without bound; f(a) is undefined. The reader drags x along the horizontal axis, and the point of the graph above x is labeled with f(x), which grows without bound in size as x approaches a."
  undergraduate:
    text: |-
      Consider a function $f$ defined near a point $a$.
      The function $f$ has an _infinite discontinuity_ at $a$ if

      $$\lim_{x \to a^{-}} \abs{f(x)} = \infty \quad \text{or} \quad \lim_{x \to a^{+}} \abs{f(x)} = \infty.$$
    figure:
      widget: function-plot
      params:
        x: [-1, 3]
        y: [-0.5, 3.5]
        segments:
          - { from: [1, -0.5], to: [1, 3.5], color: 6, dash: true }
        points:
          - { at: [1, 0], tick: true, label: a }
        choice_label: 'Limits of <i>f</i> from the left and the right'
        choices:
          - label: '−∞ and ∞'
            curves:
              - { f: "0.5/(x - 1) + 1.5", to: 1 }
              - { f: "0.5/(x - 1) + 1.5", from: 1, label: f, same: true }
            probe:
              at: 1.5
              from: -1
              to: 3
              values:
                - { f: "0.5/(x - 1) + 1.5", tex: 'f(x)', on_graph: true }
          - label: '∞ and ∞'
            curves:
              - { f: "0.2/(x - 1)^2 + 0.5", to: 1 }
              - { f: "0.2/(x - 1)^2 + 0.5", from: 1, label: f, same: true }
            probe:
              at: 1.5
              from: -1
              to: 3
              values:
                - { f: "0.2/(x - 1)^2 + 0.5", tex: 'f(x)', on_graph: true }
          - label: '∞ and −∞'
            curves:
              - { f: "-0.5/(x - 1) + 1.5", to: 1 }
              - { f: "-0.5/(x - 1) + 1.5", from: 1, label: f, same: true }
            probe:
              at: 2
              from: -1
              to: 3
              values:
                - { f: "-0.5/(x - 1) + 1.5", tex: 'f(x)', on_graph: true }
      alt: "The graph of a function f with a vertical asymptote at x = a, for the limits from the left and the right that the reader chooses. Minus infinity and infinity: f drops without bound as x approaches a from the left and rises without bound as x approaches a from the right. Infinity and infinity: f rises without bound as x approaches a from either side. Infinity and minus infinity: f rises without bound as x approaches a from the left and drops without bound as x approaches a from the right. In each, f(a) is undefined, and the reader drags x along the horizontal axis to see f(x) labeled on the graph."
---
