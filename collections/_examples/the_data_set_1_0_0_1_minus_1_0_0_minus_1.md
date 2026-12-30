---
published: false
title: 'The data set $(1, 0)$, $(0, 1)$, $(-1, 0)$, $(0, -1)$'
level: high-school
values:
  covariance: '$\operatorname{Cov} = 0$'
  linear_regression: 'The line $y = 0$'
  principal_component_analysis: 'Every line through $(0, 0)$'
why:
  covariance: >-
    The mean of the $x$-values is $0$, and so is the mean of the $y$-values, so the covariance is the mean of the products $x_i y_i$.
    Each product is $0$, because each data point has a coordinate that is $0$.
  linear_regression: >-
    For the line $y = a + b x$, the sum of the squared vertical distances from the data points to the line is $4 a^2 + 2 b^2 + 2$, which is smallest if $a = 0$ and $b = 0$.
  principal_component_analysis: >-
    If a line is at a distance $d$ from $(0, 0)$, then the sum of the squared perpendicular distances from the data points to the line is $2 + 4 d^2$, which does not depend on the direction of the line.
    Therefore, the sum has its smallest value, $2$, for every line through $(0, 0)$.
---
### Principal directions

The [covariance matrix](/dictionary/definitions/covariance) of the data set is

$$\Sigma = \begin{bmatrix} 1/2 & 0 \\ 0 & 1/2 \end{bmatrix}.$$

The two [eigenvalues](/dictionary/definitions/eigenvalue) of $\Sigma$ are equal, so every [unit vector](/dictionary/definitions/unit-vector) in $\reals^2$ is an [eigenvector](/dictionary/definitions/eigenvector) of $\Sigma$ and can be the first principal direction $\unitvect{v}_1$.
The second principal direction is then one of the two unit vectors that are orthogonal to $\unitvect{v}_1$.
