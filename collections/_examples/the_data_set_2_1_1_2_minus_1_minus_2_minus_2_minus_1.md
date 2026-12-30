---
published: false
title: 'The data set $(2, 1)$, $(1, 2)$, $(-1, -2)$, $(-2, -1)$'
level: high-school
values:
  covariance: '$\operatorname{Cov} = 2$'
  correlation: '$\rho = 0.8$'
  linear_regression: 'The line $y = 0.8 x$'
  principal_component_analysis: 'The line $y = x$'
why:
  covariance: >-
    The mean of the $x$-values is $0$, and so is the mean of the $y$-values, so the covariance is the mean of the products $x_i y_i$.
    Each of the four products is $2$.
  correlation: |-
    The covariance of the $x$-values and the $y$-values is $2$, and the variance of each list of values is $(4 + 1 + 1 + 4)/4 = 2.5$, so the correlation is

    $$\frac{2}{\sqrt{2.5} \sqrt{2.5}} = \frac{2}{2.5} = 0.8.$$
  linear_regression: >-
    The least squares line passes through the mean of the data points, $(0, 0)$, and its slope is the covariance divided by the variance of the $x$-values, $2/2.5 = 0.8$.
  principal_component_analysis: >-
    Each of the four data points is at a distance of $1/\sqrt{2}$ from the line $y = x$, measured perpendicular to the line, so the sum of the squared distances is $4(1/2) = 2$.
    The sum is larger for every other line, such as $y = 0.8 x$, for which the sum is about $2.195$.
---
### Two kinds of distance

[Linear regression](/dictionary/definitions/linear-regression) measures the distance from a data point to the line vertically, and [principal component analysis](/dictionary/definitions/principal-component-analysis) measures the distance perpendicular to the line.
Each method chooses the line that has the smallest sum of squared distances of its own kind:

| Kind of distance | Sum of squares for $y = 0.8 x$ | Sum of squares for $y = x$ |
|---|---|---|
| Vertical | **3.6** | 4 |
| Perpendicular | about 2.195 | **2** |

### Principal directions

The [covariance matrix](/dictionary/definitions/covariance) of the data set is

$$\Sigma = \begin{bmatrix} 2.5 & 2 \\ 2 & 2.5 \end{bmatrix}.$$

The [eigenvalues](/dictionary/definitions/eigenvalue) of $\Sigma$ are $\lambda_1 = 4.5$ and $\lambda_2 = 0.5$, and the principal directions are the unit [eigenvectors](/dictionary/definitions/eigenvector)

$$\unitvect{v}_1 = \frac{1}{\sqrt{2}} \begin{bmatrix} 1 \\ 1 \end{bmatrix} \quad \text{and} \quad \unitvect{v}_2 = \frac{1}{\sqrt{2}} \begin{bmatrix} 1 \\ -1 \end{bmatrix}.$$

The first principal component accounts for $4.5 / (4.5 + 0.5) = 90\%$ of the total variance.

For example, the first principal component of the data point $(2, 1)$ is $(2, 1) \cdot \unitvect{v}_1 = 3/\sqrt{2} \approx 2.12$, and the second principal component is $(2, 1) \cdot \unitvect{v}_2 = 1/\sqrt{2} \approx 0.71$.
