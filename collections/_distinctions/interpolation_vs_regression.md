---
published: false
title: Interpolation vs. Regression
kind: siblings
areas: [analysis, statistics]
summary: >
  Given data points $(x_1, y_1), \dots, (x_n, y_n)$, one often wants a function $f$ that describes how $y$ depends on $x$, to estimate $y$ at new values of $x$.
  [Interpolation](/dictionary/definitions/interpolation), in the sense of numerical analysis, uses a function that passes through every data point, so that $f(x_i) = y_i$ for every $i$, which suits exact data, such as a table of values of a known function.
  [Regression](/dictionary/definitions/regression) uses the function from a smaller family, such as the [straight lines](/dictionary/definitions/line), that fits the data best, usually by least squares, which suits measurements that contain errors, because the function averages the errors out instead of following them.
figure:
  widget: regression
  params:
    show: [interpolant, line]
    points: [[0.5, 1], [1.5, 2.5], [2.5, 2], [3.5, 4], [4.5, 3.5], [5.5, 5.5]]
  caption: |-
    Data points, the polynomial $p$ through all of them (green), and their least squares line (black) with its errors (orange, dashed). Drag the points.
  alt: "Six data points that lie roughly along a line, the polynomial of degree 5 that passes through all of them, and the least squares line, which passes through none of them. Moving a point bends the polynomial a lot, between and beyond the data points, and moves the line a little."
terms:
  - interpolation
  - regression
examples:
  - example: estimating_y_at_1_5_from_0_0_1_1_and_2_4_by_the_parabola_through_them_and_by_the_least_squares_line
    why: >-
      Estimating $y$ at $x = 1.5$ from the data points $(0, 0)$, $(1, 1)$, and $(2, 4)$ gives $2.25$ from the parabola through the data points, which is interpolation, and $2.67$ from the least squares line, which is regression.
  - example: estimating_the_temperature_at_noon_from_9_am_and_3_pm
  - example: predicting_an_exam_score_from_hours_studied
see_also:
  - interpolation_vs_extrapolation
  - linear_vs_logistic_regression
---
## Notes

- If the $n$ data points have different values of $x$, then exactly one [polynomial](/dictionary/definitions/polynomial) of [degree](/dictionary/definitions/degree-of-polynomial) at most $n - 1$ passes through them, and [regression](/dictionary/definitions/regression) by least squares with the polynomials of degree at most $n - 1$ gives that polynomial.
  A family with as many parameters as data points makes regression into interpolation, and the function follows the errors in the data, which is called _overfitting_.
- In statistics, "[interpolation](/dictionary/definitions/interpolation)" often means any estimate at a point inside the range of the data, including an estimate from a regression [line](/dictionary/definitions/line), so a regression model can be used for interpolation or for [extrapolation](/dictionary/definitions/extrapolation).
