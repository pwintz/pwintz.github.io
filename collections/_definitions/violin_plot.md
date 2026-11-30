---
published: false
title: Violin Plot
term: violin plot
applies_to: data sets
levels:
  high-school:
    text: |-
      A _violin plot_ is a drawing that shows the shape of a data set along a number line by a smooth outline whose width at each value shows how many data values are near that value.
      The outline is mirrored on both sides of the number line, so that the shape looks like a violin when the data have two peaks.
  undergraduate:
    text: |-
      Consider a data set $x_1, \dots, x_n$ of [real numbers](/dictionary/definitions/real-number).
      A _violin plot_ of the data set is a drawing of a kernel density estimate $\hat{f}$ of the data, mirrored about a center line: at each value $x$ along the center line, the outline extends a distance proportional to $\hat{f}(x)$ on each side, where

      $$\hat{f}(x) = \frac{1}{n h} \sum_{i = 1}^{n} K\left(\frac{x - x_i}{h}\right)$$

      for a kernel $K$, such as the standard normal density, and a bandwidth $h > 0$.
properties:
  - |-
    A violin plot shows how many peaks the data have, and where the data are dense or sparse, which a [box plot](/dictionary/definitions/box-plot) does not show.
  - |-
    The shape of a violin plot depends on the bandwidth $h$: a small bandwidth shows bumps from single data values, and a large bandwidth smooths over real peaks.
  - |-
    A violin plot extends past the smallest and largest data values by about the bandwidth, so the outline can suggest values that are impossible, such as negative counts.
---
Violin plots often have a small [box plot](/dictionary/definitions/box-plot), or lines at the quartiles, drawn inside the outline.
