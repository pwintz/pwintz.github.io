---
title: Chebyshev Distance
term: Chebyshev distance
applies_to: points
synonyms: [chessboard distance, maximum metric, '$d_{\infty}(p, q)$']
levels:
  high-school:
    text: |-
      Consider two points $p = (p_1, p_2)$ and $q = (q_1, q_2)$ in $\reals^2$.
      The _Chebyshev distance_ between $p$ and $q$ is the larger of the horizontal distance and the vertical distance between $p$ and $q$:

      $$d_{\infty}(p, q) = \max(\abs{p_1 - q_1}, \abs{p_2 - q_2}).$$
    figure:
      widget: distances
      params:
        of: distance
        show: [chebyshev]
      caption: |-
        The Chebyshev distance between $p$ and $q$. Drag $p$ and $q$.

  undergraduate:
    text: |-
      Consider two points $p = (p_1, \dots, p_n)$ and $q = (q_1, \dots, q_n)$ in $\reals^n$.
      The _Chebyshev distance_ between $p$ and $q$ is the largest of the coordinate differences $\abs{p_i - q_i}$:

      $$d_{\infty}(p, q) = \max_{1 \le i \le n} \abs{p_i - q_i}.$$
    figure:
      widget: distances
      params:
        of: distance
        show: [chebyshev]
      caption: |-
        The Chebyshev distance between $p$ and $q$. Drag $p$ and $q$.
properties:
  - |-
    The Chebyshev distance is $\norm{p - q}_{\infty}$, the [infinity norm](/dictionary/definitions/infinity-norm) of the difference.
  - |-
    On a chessboard, the Chebyshev distance between two squares is the number of moves a king needs to go from one to the other.
---
