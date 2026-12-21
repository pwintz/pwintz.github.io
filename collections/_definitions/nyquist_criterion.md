---
# TODO (Claude): Add a figure.
# - Make it so the reader can select N and P and the resulting nyquist plot matches their selection. 
# - At the bottom, show the conclusion of the criterion. 
published: false
title: Nyquist Stability Criterion
term: Nyquist
applies_to: feedback loops
levels:
  undergraduate:
    context: linear feedback systems
    text: |-
      Consider a linear [feedback](/dictionary/definitions/feedback) loop with open-loop frequency response $L(i \omega)$, and the plot of $L(i \omega)$ in the complex plane.
      The _Nyquist_ stability criterion is a test for the stability of the [closed loop](/dictionary/definitions/closed-loop), based on how many times that plot encircles the point $-1$, counted against the number of unstable open-loop [poles](/dictionary/definitions/pole).
properties:
  # TODO: Create and link "Bode stability criterion". Link "gain margin" and "frequency response". 
  - |-
    The Bode stability criterion (positive gain and [phase margins](/dictionary/definitions/phase-margin)) is a special case that applies when the open-loop system is stable and its frequency response crosses the critical gain and phase only once.
---

### The Nyquist Contour

For the Nyquist stability criterion, $s$ goes around the whole Nyquist contour, which runs up the imaginary axis and closes with a large half-circle in the right half-plane, and makes small detours around the poles of $L$ on the imaginary axis.
If $L(s) \to 0$ as $\abs{s} \to \infty$ and $L$ has no poles on the imaginary axis, then the large half-circle maps to the point $0$, and the [Nyquist plot](/dictionary/definitions/nyquist-plot) of $L(i \omega)$ is the whole image of the contour.

### Counting Unstable Poles

If the Nyquist plot of $L$ encircles $-1$ clockwise $N$ times, and $L$ has $P$ [poles](/dictionary/definitions/pole) in the right half-plane, then the [closed loop](/dictionary/definitions/closed-loop) has

$$Z = N + P$$

poles in the right half-plane.
See [this example](/dictionary/examples/l-s-eq-2-over-s-minus-1).
