---
title: Triangle Inequality
term: triangle inequality
applies_to: norms and metrics
levels:
  elementary:
    text: |-
      Consider a triangle that has sides with lengths $A$, $B$, and $C$.
      The _triangle inequality_ states that

      $$C \leq A + B.$$

      That is, each side of a triangle is at most as long as the other two sides put together.
    figure:
      widget: triangle-inequality
      alt: "A triangle with sides of lengths A, B, and C. The reader drags the corners, and a box compares C with A + B, as in C = 4.00 ≤ A + B = 3.20 + 3.50 = 6.70."

    # So walking straight from one corner to another is no longer than walking there through the third corner.
  high-school:
    text: |-
      The _triangle inequality_ states that, for all vectors $\vect{x}$ and $\vect{y}$,

      $$\norm{\vect{x} + \vect{y}} \leq \norm{\vect{x}} + \norm{\vect{y}}.$$

      For numbers $a$ and $b$, it states that $\abs{a + b} \le \abs{a} + \abs{b}$.
    figure:
      widget: triangle-inequality
      params:
        vectors: true
      alt: "Two vectors x and y in the plane, with y drawn from the tip of x, and their sum x + y from 0 to the tip of y, which make a triangle. The reader drags the tip of x and the tip of x + y, and a box compares the length of x + y with the lengths of x and y together, as in ‖x + y‖ = 4.24 ≤ ‖x‖ + ‖y‖ = 3.04 + 2.69 = 5.73."
  undergraduate:
    context: norms
    text: |-
      Consider a [vector space](/dictionary/definitions/vector-space) $V$ and a function $\norm{\cdot} : V \to [0, \infty)$.
      The function satisfies the _triangle inequality_ if, for all $\vect{x}, \vect{y} \in V$,

      $$\norm{\vect{x} + \vect{y}} \le \norm{\vect{x}} + \norm{\vect{y}}.$$
    figure:
      widget: triangle-inequality
      params:
        vectors: true
      alt: "Two vectors x and y in the plane, with y drawn from the tip of x, and their sum x + y from 0 to the tip of y, which make a triangle. The reader drags the tip of x and the tip of x + y, and a box compares the length of x + y with the lengths of x and y together, as in ‖x + y‖ = 4.24 ≤ ‖x‖ + ‖y‖ = 3.04 + 2.69 = 5.73."
  graduate:
    context: metrics
    text: |-
      Consider a set $X$ and a function $d : X \times X \to [0, \infty)$.
      The function satisfies the _triangle inequality_ if, for all $x, y, z \in X$,

      $$d(x, z) \le d(x, y) + d(y, z).$$
properties:
  - |-
    The triangle inequality is one of the conditions in the definitions of a [norm](/dictionary/definitions/norm) and of a [metric](/dictionary/definitions/metric).
    For a norm, the metric $d(x, y) = \norm{x - y}$ satisfies the metric version of the triangle inequality.
  - |-
    The reverse triangle inequality

    $$\abs{\norm{\vect{x}} - \norm{\vect{y}}} \le \norm{\vect{x} - \vect{y}}$$

    follows from the triangle inequality.
  - |-
    For the [norm](/dictionary/definitions/norm) of an [inner product](/dictionary/definitions/inner-product), the triangle inequality follows from the [Cauchy–Schwarz inequality](/dictionary/definitions/cauchy-schwarz-inequality):

    $$\norm{\vect{x} + \vect{y}}^2 = \norm{\vect{x}}^2 + 2 \ip{\vect{x}}{\vect{y}} + \norm{\vect{y}}^2 \le \norm{\vect{x}}^2 + 2 \norm{\vect{x}} \norm{\vect{y}} + \norm{\vect{y}}^2 = (\norm{\vect{x}} + \norm{\vect{y}})^2.$$

    This calculation is for a real [inner product space](/dictionary/definitions/inner-product-space).
  - |-
    For the [Euclidean norm](/dictionary/definitions/euclidean-norm), equality holds if and only if one of $\vect{x}$ and $\vect{y}$ is a nonnegative multiple of the other, so that the "triangle" is flat, otherwise strict inequality is achieved.
---
The Pythagorean theorem is a related result about the same triangle: if $\vect{x}$ and $\vect{y}$ are [orthogonal](/dictionary/definitions/orthogonal-vectors), then

$$\norm{\vect{x} + \vect{y}}^2 = \norm{\vect{x}}^2 + \norm{\vect{y}}^2.$$

For a right triangle, the triangle inequality says only that the hypotenuse $\vect{x} + \vect{y}$ is no longer than the two legs together, but the Pythagorean theorem gives its exact length.
See [this example](/dictionary/examples/pythagorean-theorem).
