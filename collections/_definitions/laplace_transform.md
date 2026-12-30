---
title: Laplace Transform
term: Laplace transform
applies_to: functions
synonyms: ["$\\mathcal{L}f$", $F(s)$]
levels:
  high-school:
    text: |-
      Consider a function of time, such as a signal that starts at time $0$.
      The _Laplace transform_ turns the function into a function of a (complex) [frequency](/dictionary/definitions/frequency-oscillation).
  undergraduate:
    text: |-
      Consider a function $f$ defined on $[0, \infty)$.
      The _Laplace transform_ of $f$ is

      $$F(s) = \int_0^{\infty} f(t) e^{-s t} \dt,$$

      for the complex numbers $s$ where the [integral](/dictionary/definitions/improper-integral) converges (its region of convergence).
    figure:
      widget: integral-transform
      params:
        transform: laplace
        fn: step
      alt: "Three plots, one above the other. The first shows a function f(t) for t ≥ 0, split into three parts, A, B, and C. The second shows f(t) e^(−s t) for a chosen real number s, with the area under each part up to the upper limit b. The third shows the Laplace transform F(s) for real s as a stack of three layers, one for each part of f: at the chosen s, the thickness of each layer is the area under that part in the second plot. The value of s and the limit b can be changed, and b can sweep from left to right to add up the area. The function f can be chosen from several, including three blocks whose heights and edges can be changed. For f(t) = 1, the integral diverges for s ≤ 0. A box gives the integral up to b and its value."
---
Laplace transforms are useful because they turn [linear differential equations](/dictionary/definitions/linear-ordinary-differential-equation) into [algebraic equations](/dictionary/definitions/polynomial-equation).