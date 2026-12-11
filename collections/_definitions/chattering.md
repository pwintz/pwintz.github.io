---
published: false
title: Chattering
term: chattering
applies_to: discontinuous feedback
levels:
  undergraduate:
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) law that switches discontinuously between values, such as a [sliding mode controller](/dictionary/definitions/sliding-mode-control) or an [on–off controller](/dictionary/definitions/on-off-control).
      _Chattering_ is a fast oscillation of the input and the state about the switching surface, caused by delays, sampling, or fast dynamics that are not in the model, which keep the switches from happening exactly on the surface.
properties:
  - |-
    In an ideal sliding mode, the input switches infinitely fast, and the motion along the switching surface is described by [Filippov solutions](/dictionary/definitions/filippov-solution).
    Chattering is what happens instead in a real system, where switching takes time.
  - |-
    Chattering wears out actuators and can excite fast dynamics that are not in the model.
  - |-
    A _boundary layer_ reduces chattering by replacing the discontinuous $\operatorname{sgn}(\sigma)$ in the [controller](/dictionary/definitions/controller) with a continuous approximation, such as $\operatorname{sat}(\sigma/\varepsilon)$, at the cost of driving the state only to a [neighborhood](/dictionary/definitions/neighborhood) of the surface $\sigma = 0$.
  - |-
    In [on–off control](/dictionary/definitions/on-off-control) with a hysteresis band, a wider band lowers the [frequency](/dictionary/definitions/frequency-oscillation) of switching and raises the size of the oscillation.
---
In [optimal control](/dictionary/definitions/optimal-control), a _chattering control_ is a different idea: an optimal input that switches infinitely many times in a finite time, as in Fuller's problem.
Rapid switching of a [hybrid system](/dictionary/definitions/hybrid-system) is also called chattering, and in the limit it can become a [Zeno solution](/dictionary/definitions/zeno-solution).
