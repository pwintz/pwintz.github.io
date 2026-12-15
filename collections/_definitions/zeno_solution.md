---
title: Zeno Solution
term: Zeno (solution)
applies_to: solutions of hybrid systems
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   A [hybrid system](/dictionary/definitions/hybrid-system) is a system whose state changes both continuously, which is called flowing, and suddenly, in jumps, such as a ball that falls and bounces off the floor.
#   A real ball loses energy at each bounce, so the bounces get lower and closer together in time.
#   In the standard model of the ball, infinitely many bounces happen before a finite time, so the model's solution cannot continue past that time.
#   Zeno solutions are the solutions with this behavior.
levels:
  graduate:
    text: |-
      A solution of a [hybrid system](/dictionary/definitions/hybrid-system) is _Zeno_ if it has infinitely many jumps while its ordinary time stays [bounded](/dictionary/definitions/bounded).
---

In a Zeno solution, the time between jumps approaches zero, meaning the system jumps infinitely often jumps infinitely often in a finite amount of time.

Conversely, a solution is not necessarily Zeno if the time between jumps. 
For example, if the time between jumps is given by the harmonic sequence

$$1,~1/2,~1/3,~1/4,~1/5,~\dots$$

the ordinary time approaches infinity because the harmonic sequence diverges:

$$
1 + 1/2 + 1/3 + 1/4 + 1/5 + \dots = \infty
$$