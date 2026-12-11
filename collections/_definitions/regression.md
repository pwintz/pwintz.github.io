---
published: false
title: Regression
term: regression
applies_to: data
synonyms: [regression analysis]
levels:
  high-school:
    text: |-
      Consider data points $(x_1, y_1), \dots, (x_n, y_n)$, where the values $y_i$ are measurements that contain errors.
      _Regression_ is the method of estimating how $y$ depends on $x$ by choosing, from a family of functions such as the [straight lines](/dictionary/definitions/line), the function $f$ that fits the data points best, usually the function that minimizes the sum of the squared errors

      $$\sum_{i = 1}^{n} \bigl(y_i - f(x_i)\bigr)^2.$$
    figure:
      widget: regression
      params:
        show: [line]
      caption: |-
        Data points and their least squares line. Drag the points.
      alt: "Data points that can be moved, the straight line that minimizes the sum of the squared vertical distances from the points to the line, and that sum."
  undergraduate:
    context: statistics
    text: |-
      Consider data $(x_1, y_1), \dots, (x_n, y_n)$ modeled as

      $$y_i = f(x_i) + \varepsilon_i,$$

      where $f$ is an unknown function and the errors $\varepsilon_1, \dots, \varepsilon_n$ are [random variables](/dictionary/definitions/random-variable) with mean $0$.
      _Regression_ is the problem of estimating $f$ from the data, usually by choosing $f$ from a family of functions $f_\theta$, indexed by parameters $\theta$, to minimize a measure of the errors, such as the sum of the squared errors

      $$\sum_{i = 1}^{n} \bigl(y_i - f_\theta(x_i)\bigr)^2.$$
properties:
  - |-
    [Linear regression](/dictionary/definitions/linear-regression) is regression with a family of functions that depend linearly on the parameters, such as the [lines](/dictionary/definitions/line) $f_\theta(x) = \theta_0 + \theta_1 x$.
  - |-
    In the model $y = f(x) + \varepsilon$, the function $f(x) = \mathbb{E}[y \mid x]$ is the function that minimizes the mean squared error $\mathbb{E}\bigl[(y - f(x))^2\bigr]$, so least squares regression estimates the conditional mean of $y$ given $x$.
---
The name comes from Francis Galton, who found that the children of very tall parents tend to be shorter than their parents, closer to the average, and called this "regression toward the mean."
