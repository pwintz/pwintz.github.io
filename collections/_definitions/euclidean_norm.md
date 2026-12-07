---
title: Euclidean Norm
term: Euclidean norm
applies_to: vectors in $\reals^n$
synonyms: ['$\norm{x}_2$', 2-norm, $\ell^2$ norm, length]
levels:
  high-school:
    text: |-
      Consider a [vector](/dictionary/definitions/vector) $x = (x_1, x_2)$ in $\reals^2$, drawn as an arrow from the origin.
      The _Euclidean norm_ of $x$ is the length of the arrow:

      $$\norm{x}_2 = \sqrt{x_1^2 + x_2^2}.$$
    figure:
      widget: distances
      params:
        of: norm
        show: [euclidean]
        x: [3, 4]
      caption: |-
        The Euclidean norm of $x$. Drag $x$.
  undergraduate:
    text: |-
      Consider a [vector](/dictionary/definitions/vector) $x = (x_1, \dots, x_n)$ in $\reals^n$.
      The _Euclidean norm_ of $x$ is

      $$\norm{x}_2 = \sqrt{x_1^2 + \dots + x_n^2}.$$
    figure:
      widget: distances
      params:
        of: norm
        show: [euclidean]
        x: [3, 4]
      caption: |-
        The Euclidean norm of $x$. Drag $x$.
properties:
  - |-
    The Euclidean norm comes from the [dot product](/dictionary/definitions/dot-product), as $\norm{x}_2 = \sqrt{\ip{x}{x}}$, so it is the only one of the common [norms](/dictionary/definitions/norm) on $\reals^n$ that measures angles as well as lengths.
  - |-
    Rotations and reflections do not change the Euclidean norm of a vector.
---
When no [norm](/dictionary/definitions/norm) is specified, $\norm{x}$ on $\reals^n$ usually means the Euclidean norm.
