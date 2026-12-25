---
title: '$x \mapsto x^3$, from $\reals$ to $\reals$'
level: undergraduate
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-5, 5]
    curves:
      - {"f": "x^3"}
  caption: |-
    The graph of $x \mapsto x^3$.
  alt: "The graph of y = x cubed, which passes through the origin with slope 0, decreases steeply to the left, and increases steeply to the right."
is: [
  odd_function,
  continuous,
  open_map,
  closed_map
]
why:
  odd_function: >-
    The function $x \mapsto x^3$ is odd, because $(-x)^3 = -x^3$ for every real number $x$.
  continuous: >-
    $x \mapsto x^3$ is continuous, because it is a polynomial.
  open_map: >-
    $x \mapsto x^3$ is an open map, because the image of an open set is the preimage of that set under the continuous inverse $y \mapsto \sqrt[3]{y}$, and preimages of open sets under continuous functions are open.
  closed_map: >-
    $x \mapsto x^3$ is a closed map, because the image of a closed set is the preimage of that set under the continuous inverse $y \mapsto \sqrt[3]{y}$, and preimages of closed sets under continuous functions are closed.
lean_file: Examples/XCubedOnReals
lean:
  continuous:
    - name: cube_is_continuous
      text: |-
        `IsContinuousBetweenMetricSpaces` is the undergraduate definition in the [Lean formalization of continuous](/dictionary/definitions/continuous#lean), here for the metric space $\reals$ with the distance $\abs{x - y}$.
        The theorem says that $x \mapsto x^3$ is continuous from $\reals$ to $\reals$.
        Its proof uses Mathlib's theorem that powers $x \mapsto x^n$ are continuous, a case of the verdict above (polynomials are continuous).
---
