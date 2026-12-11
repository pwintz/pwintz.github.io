---
published: false
title: 'An investment that doubles in value one year and grows eightfold the next'
level: high-school
figure:
  widget: geometric-scaling
  aspect: 5 / 4
  params:
    data: [2, 8]
  caption: |-
    Bars for the value of the investment at the start and after each year, scaled by the growth factors $2$ and $8$ (blue), and by their geometric mean $4$ in each year (orange), with the cumulative ratio $16$.
    Drag the tops of the blue bars.
  alt: "Two bar charts. In the first, the values 1, 2, and 16: the value of the investment doubles in the first year and grows eightfold in the second. In the second, the values 1, 4, and 16: growth by the geometric mean 4 in each year reaches the same value. The growth factors in the first chart can be changed, and the second chart follows their geometric mean."
description: >-
  The value of the investment is multiplied by the growth factor $2$ in the first year and by the growth factor $8$ in the second year, so the value grows $16$-fold in the two years.
values:
  arithmetic_mean: 'A growth factor of $5$ per year'
  geometric_mean: 'A growth factor of $4$ per year'
why:
  arithmetic_mean: >-
    The arithmetic mean of the growth factors $2$ and $8$ is $(2 + 8) / 2 = 5$.
    But growing by the factor $5$ each year for two years would multiply the value by $25$, which overstates the actual $16$-fold growth.
  geometric_mean: >-
    The geometric mean of the growth factors $2$ and $8$ is $\sqrt{(2)(8)} = \sqrt{16} = 4$.
    Growing by the factor $4$ each year for two years multiplies the value by $16$, the same total growth as $2$ and then $8$, so the geometric mean is the average growth factor per year.
---
