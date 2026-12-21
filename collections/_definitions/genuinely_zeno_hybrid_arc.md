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
      widget: hybrid-domain
      aspect: 4 / 3
      params:
        jumps: [0.5, 0.75, 0.875]
        endless: true
        T: 1
        t_max: 1.5
        check: genuinely_zeno
      alt: "The hybrid time domain of a hybrid arc φ, in the plane of the ordinary time t and the number of jumps j, and a box that says whether φ is genuinely Zeno. The reader chooses the number of jumps, from 0 to 4 or infinitely many, and whether the final time T is finite, and drags the jumps and T. At the start, φ flows on the intervals [0, 1/2], [1/2, 3/4], [3/4, 7/8], and so on, each half as long as the one before, with a jump after each, so its ordinary time approaches T = 1 without reaching it, and φ is genuinely Zeno. With a jump moved to T, the jumps after it stay at T, and φ is Zeno but not genuinely Zeno."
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
