---
title: Definite Integral
term: definite integral
applies_to: functions
synonyms: ['$\int_a^b f(x) \dx$']
levels:
  high-school:
    text: |-
      Consider a function $f$ on an interval $[a, b]$ whose graph lies above the $x$-axis.
      The _definite integral_ of $f$ from $a$ to $b$, written $\int_a^b f(x) \dx$, is the area of the region between the graph and the $x$-axis.
    caveat: >-
      Where $f$ is negative, the area below the $x$-axis counts as negative.
      Making "area" precise for general functions leads to the [Riemann integral](/dictionary/definitions/riemann-integral) and the [Lebesgue integral](/dictionary/definitions/lebesgue-integral).
    figure:
      widget: integral
      caption: |-
        The graph of $f(x) = 1/2 + \sin x$, with the area between the graph and the $x$-axis from $a$ to $b$ shaded: blue above the axis and orange below it.
        Drag $a$ and $b$.
      alt: "The graph of one half plus sine of x and the signed area between the graph and the x-axis from a to b, positive above the axis and negative below it. The endpoints a and b can be moved."
properties:
  - |-
    By the fundamental theorem of calculus, if $F^{\prime} = f$ on $[a, b]$ and $f$ is [continuous](/dictionary/definitions/continuous), then 
    
    $$\int_a^b f(x) \dx = F(b) - F(a).$$
---
The definite integral $\int_a^b f(x) \dx$ is a number.
The word "definite" tells it apart from the [indefinite integral](/dictionary/definitions/indefinite-integral) $\int f(x) \dx$, which is the family of [antiderivatives](/dictionary/definitions/antiderivative) of $f$.
When the meaning is clear, the definite integral is often called just the [integral](/dictionary/definitions/integral).
