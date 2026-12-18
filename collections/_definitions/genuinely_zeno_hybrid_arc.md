---
published: false
title: Genuinely Zeno Hybrid Arc
term: genuinely Zeno
applies_to: hybrid arcs
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    text: |-
      Consider a [hybrid arc](/dictionary/definitions/hybrid-arc) $\phi$ that is [Zeno](/dictionary/definitions/zeno-solution): it is [complete](/dictionary/definitions/complete-solution) and its ordinary time is [bounded](/dictionary/definitions/bounded), with $T = \sup_t \dom \phi < \infty$.
      The hybrid arc $\phi$ is _genuinely Zeno_ if its ordinary time approaches $T$ without reaching it: for every $(t, j) \in \dom \phi$,

      $$t < T.$$
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        var: t
        y_var: j
        x: [-0.15, 1.35]
        y: [-0.5, 5.5]
        curves:
          - { f: "0", from: 0, to: 0.5, ends: "[]", color: 0 }
          - { f: "1", from: 0.5, to: 0.75, ends: "[]", color: 0 }
          - { f: "2", from: 0.75, to: 0.875, ends: "[]", color: 0 }
          - { f: "3", from: 0.875, to: 0.9375, ends: "[]", color: 0 }
          - { f: "4", from: 0.9375, to: 0.96875, ends: "[]", color: 0 }
          - { f: "5", from: 0.96875, to: 0.984375, ends: "[]", color: 0 }
        segments:
          - { from: [0.5, 0], to: [0.5, 1], color: 7, dash: true }
          - { from: [0.75, 1], to: [0.75, 2], color: 7, dash: true }
          - { from: [0.875, 2], to: [0.875, 3], color: 7, dash: true }
          - { from: [0.9375, 3], to: [0.9375, 4], color: 7, dash: true }
          - { from: [0.96875, 4], to: [0.96875, 5], color: 7, dash: true }
          - { from: [0.984375, 5], to: [0.984375, 5.5], color: 7, dash: true }
          - { from: [1, -0.5], to: [1, 5.5], color: 6, dash: true, key: 't = T = 1' }
      alt: "The hybrid time domain of a genuinely Zeno hybrid arc: it flows on the intervals [0, 1/2], [1/2, 3/4], [3/4, 7/8], and so on, each half as long as the one before, with a jump after each, so its ordinary time approaches T = 1 without reaching it."
properties:
  - |-
    A [Zeno](/dictionary/definitions/zeno-solution) [hybrid arc](/dictionary/definitions/hybrid-arc) is genuinely Zeno if and only if it is not [eventually discrete](/dictionary/definitions/eventually-discrete-hybrid-arc).
  - |-
    A genuinely Zeno [hybrid arc](/dictionary/definitions/hybrid-arc) has infinitely many intervals of flow, and their lengths add up to $T$.
---
In a genuinely Zeno hybrid arc, the arc flows between every two jumps, but the intervals of flow shrink fast enough that infinitely many jumps happen before the ordinary time $T$.
The usual [model](/dictionary/definitions/model-control-system) of a bouncing ball has genuinely Zeno solutions.

[Zeno](/dictionary/definitions/zeno-solution) behavior of the other kind, from [eventually discrete](/dictionary/definitions/eventually-discrete-hybrid-arc) [hybrid arcs](/dictionary/definitions/hybrid-arc), is often harmless or easy to remove from a model, because the jumps all happen at the same ordinary time, such as a timer that resets to a value from which it jumps again.
Genuinely Zeno behavior is a property of the model that cannot be removed by deleting a few jumps.
