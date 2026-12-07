---
published: false
title: Weighted Average
term: weighted average
applies_to: data
synonyms: [weighted mean]
levels:
  elementary:
    text: |-
      A _weighted average_ is an average in which some values count more than others.
    figure:
      widget: weighted-average
      params:
        values: [4, 2]
        weights: [3, 1]
      caption: |-
        The calculation of a weighted average.
  high-school:
    text: |-
      The _weighted average_ of values $x_i$ with nonnegative weights $w_i$ is 
      
      $$\frac{\sum_i w_i x_i}{\sum_i w_i}.$$
      
      Values with larger weights count more.

#   undergraduate:
#     text: |-
#       The _weighted average_ of a function $f(x) : I \to \reals$ with a positive weight function $w(x)$ is 
# 
#       $$\int_I w(x) f(x) ~dx.$$
    figure:
      widget: weighted-average
      params:
        values: [4, 2]
        weights: [3, 1]
      caption: |-
        The calculation of a weighted average.

properties:
  - |-
    With equal weights, the weighted average is the ordinary mean.
  - |-
    A weighted average lies between the smallest and largest of the values $x_i$.
---
