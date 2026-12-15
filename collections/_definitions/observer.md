---
title: Observer
term: observer
applies_to: state estimation
synonyms: [state observer]
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   Many control designs, such as [state feedback](/dictionary/definitions/state-feedback), assume that the whole [state](/dictionary/definitions/state-control-system) of the system is known: the numbers, such as position and [velocity](/dictionary/definitions/velocity), that describe the system at the current moment.
#   In practice, sensors measure only part of the state, called the system's [output](/dictionary/definitions/output-control-system).
#   For example, a sensor on a pendulum might measure its angle but not how fast it swings.
#   An observer supplies the missing parts of the state, so that a controller designed for the whole state can use the observer's estimate instead.
levels:
  high-school:
    text: |-
      Consider a system with some quantities that you can measure and others that you cannot.
      An _observer_ is a calculation that estimates the quantities you cannot measure directly from the ones you can.
  undergraduate:
    text: |-
      Consider a plant with input $u$, output $y$, and an unknown state $x(t)$.
      An _observer_ is a dynamical system that takes $u$ and $y$ and produces a state estimate $\hat{x}(t)$ such that $\hat{x}(t) - x(t) \to 0$.
properties:
  - |-
    A [Luenberger observer](/dictionary/definitions/luenberger-observer) whose error converges to zero (that is, with $A - L C$ Hurwitz) exists exactly when $(A, C)$ is [detectable](/dictionary/definitions/detectable).
---
