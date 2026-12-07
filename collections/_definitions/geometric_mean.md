---
published: false
title: Geometric Mean
term: geometric mean
applies_to: lists of positive numbers
levels:
  high-school:
    text: |-
      Consider positive numbers $x_1, \dots, x_n$.
      The _geometric mean_ of $x_1, \dots, x_n$ is the $n$th root of the product $x_1 x_2 \cdots x_n$:

      $$\sqrt[n]{x_1 x_2 \cdots x_n}.$$
    figures:
      - widget: data-summary
        params:
          data: [1, 3, 9]
          show: [geometric_mean]
          label: Numbers
        caption: |-
          The calculation of the geometric mean.
      - widget: geometric-scaling
        params:
          data: [2, 9, 1.5]
        aspect: 5 / 4
        caption: |-
          Bars of heights $1$, $x_1$, $x_1 x_2$, and $x_1 x_2 x_3$ for the factors $2$, $9$, and $1.5$ (blue), and of heights $1$, $g$, $g^2$, and $g^3$ for their geometric mean $g$ (vermillion), with the ratios between neighboring bars and the cumulative ratio.
          Drag the tops of the blue bars.
        alt: Two bar charts side by side. The blue bars have heights 1, 2, 18, and 27, with arrows between them labeled times 2, times 9, and times 1.5. The vermillion bars have heights 1, 3, 9, and 27, with arrows labeled times g, where g = 3. Beside each chart, an arrow from height 1 to height 27 is labeled times 27, and a dashed line joins the two last bars. Dragging the blue bars changes the factors, and the vermillion bars follow their new geometric mean.
        text_after: |-
          Scaling by the numbers $x_1, \dots, x_n$ one after another gives the same result as scaling by their geometric mean $g$ at each of the $n$ steps, because

          $$g^n = x_1 x_2 \cdots x_n.$$
properties:
  - |-
    The geometric mean is at most the [arithmetic mean](/dictionary/definitions/arithmetic-mean), with equality only when all of the numbers are the same number (the AM–GM inequality).
  - |-
    The logarithm of the geometric mean is the [arithmetic mean](/dictionary/definitions/arithmetic-mean) of the logarithms.

  - |-
    The geometric mean is suitable for finding the average of growth factors and ratios: a quantity that grows by the factors $x_1, \dots, x_n$ ends where it would if it grew by their geometric mean each time.
---
