---
title: Weighted Average
term: weighted average
applies_to: data
synonyms: [weighted mean]
levels:
  elementary:
    text: |-
      A _weighted average_ is an average in which some values count more than others.
      If we put a weight at each value on a number line, then the weighted average is the point where the number line balances.
    figure:
      widget: balance
      params:
        values: [2, 4]
        weights: [3, 1]
      alt: "A beam marked with the numbers from 0 to 8, with 3 blocks stacked at 2 and 1 block at 4. The beam balances on a support at 2.5, the weighted average. The position of each stack and its number of blocks can be changed, and the support moves to the new weighted average. If the support is moved away from the weighted average, the beam tips. A box shows the calculation (3 × 2 + 1 × 4)/(3 + 1) = 10/4 = 2.5."
  high-school:
    text: |-
      The _weighted average_ of values $x_i$ with nonnegative weights $w_i$ is 
      
      $$\frac{\sum_i w_i x_i}{\sum_i w_i}.$$
      
      Values with larger weights count more.
    figure:
      widget: weighted-average
      params:
        values: [4, 2]
        weights: [3, 1]
      caption: |-
        The calculation of a weighted average.
  undergraduate:
    context: functions on an interval
    text: |-
      Consider an interval $I$, a function $f : I \to \reals$, and a weight function $w : I \to [0, \infty)$ such that the integrals below exist and $\int_I w(x) \dx > 0$.
      The _weighted average_ of $f$ with the weight function $w$ is

      $$\frac{\int_I w(x) f(x) \dx}{\int_I w(x) \dx}.$$

      The integrals take the place of the sums $\sum_i w_i x_i$ and $\sum_i w_i$ in the weighted average of finitely many values $x_i$.
    figure:
      widget: weighted-average-function
      alt: "Two plots over the interval from 0 to 4, one above the other. The first shows a weight function w(x) ≥ 0. The second shows a function f(x), with a line at the weighted average of f. The heights of both curves can be changed at each whole number, and the weighted average moves toward the values of f where w is large. A box shows the integral of w(x) f(x), divided by the integral of w(x). If w is 0 everywhere, the weighted average is undefined."
properties:
  - |-
    With equal weights, the weighted average is the ordinary mean.
  - |-
    A weighted average lies between the smallest and largest of the values $x_i$.
---
