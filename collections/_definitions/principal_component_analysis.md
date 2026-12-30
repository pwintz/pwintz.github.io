---
published: false
title: Principal Component Analysis
term: principal component analysis
applies_to: data
synonyms: [PCA]
levels:
  high-school:
    text: |-
      Consider data points $(x_1, y_1), \dots, (x_n, y_n)$.
      _Principal component analysis_ is the method of fitting a straight [line](/dictionary/definitions/line) to the data points by choosing the line that [minimizes](/dictionary/definitions/minimizer) the sum of the squared distances from the data points to the line:

      $$d_1^2 + d_2^2 + \dots + d_n^2,$$

      where $d_i$ is the distance from the point $(x_i, y_i)$ to the line, measured [perpendicular](/dictionary/definitions/perpendicular) to the line.
      The line points in the direction in which the data points are spread out the most.
    caveat: |-
      If each data point has more than two coordinates, then principal component analysis finds several directions, not only the direction of one [line](/dictionary/definitions/line).
  undergraduate:
    context: data in $\reals^d$
    text: |-
      Consider data points $\vect{x}_1, \dots, \vect{x}_n \in \reals^d$ with [mean](/dictionary/definitions/arithmetic-mean) $\bar{\vect{x}}$.
      _Principal component analysis_ is the method of choosing [unit vectors](/dictionary/definitions/unit-vector) $\unitvect{v}_1, \dots, \unitvect{v}_d$, one after another, such that each $\unitvect{v}_k$ maximizes the [variance](/dictionary/definitions/variance) of the data in the direction $\unitvect{v}$,

      $$\frac{1}{n} \sum_{i = 1}^{n} \bigl((\vect{x}_i - \bar{\vect{x}}) \cdot \unitvect{v}\bigr)^2,$$

      over all unit vectors $\unitvect{v} \in \reals^d$ that are [orthogonal](/dictionary/definitions/orthogonal-vectors) to $\unitvect{v}_1, \dots, \unitvect{v}_{k - 1}$.

      The vector $\unitvect{v}_k$ is called the *$k$th principal direction*, and the number $(\vect{x}_i - \bar{\vect{x}}) \cdot \unitvect{v}_k$ is called the *$k$th principal component* of $\vect{x}_i$.
  graduate:
    context: random vectors
    text: |-
      Consider a random vector $X$ in $\reals^d$ whose components have finite [variances](/dictionary/definitions/variance).
      _Principal component analysis_ of $X$ is the method of choosing [unit vectors](/dictionary/definitions/unit-vector) $\unitvect{v}_1, \dots, \unitvect{v}_d$, one after another, such that each $\unitvect{v}_k$ maximizes

      $$\operatorname{Var}(X \cdot \unitvect{v})$$

      over all unit vectors $\unitvect{v} \in \reals^d$ that are [orthogonal](/dictionary/definitions/orthogonal-vectors) to $\unitvect{v}_1, \dots, \unitvect{v}_{k - 1}$.

      The vector $\unitvect{v}_k$ is called the *$k$th principal direction* of $X$, and the [random variable](/dictionary/definitions/random-variable) $(X - \mathbb{E}[X]) \cdot \unitvect{v}_k$ is called the *$k$th principal component* of $X$.
properties:
  - |-
    The principal directions $\unitvect{v}_1, \dots, \unitvect{v}_d$ are an [orthonormal](/dictionary/definitions/orthonormal) [basis](/dictionary/definitions/vector-basis) of $\reals^d$.
  - |-
    The principal directions are [eigenvectors](/dictionary/definitions/eigenvector) of the [covariance matrix](/dictionary/definitions/covariance)

    $$\Sigma = \frac{1}{n} \sum_{i = 1}^{n} (\vect{x}_i - \bar{\vect{x}}) (\vect{x}_i - \bar{\vect{x}})\trans,$$

    in the order of their [eigenvalues](/dictionary/definitions/eigenvalue) $\lambda_1 \geq \lambda_2 \geq \dots \geq \lambda_d$.
  - |-
    The [variance](/dictionary/definitions/variance) of the data in the direction $\unitvect{v}_k$ is the [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda_k$ of $\Sigma$.
  - |-
    The principal components are uncorrelated.
    That is, if $j \neq k$, then the [covariance](/dictionary/definitions/covariance) of the $j$th and the $k$th principal components is $0$.
  - |-
    Among all $m$-dimensional [affine sets](/dictionary/definitions/affine-set), the set $\bar{\vect{x}} + \Span{\unitvect{v}_1, \dots, \unitvect{v}_m}$ minimizes the sum of the squared distances from the data points to the set.
  - |-
    If $B$ is the matrix whose rows are $(\vect{x}_i - \bar{\vect{x}})\trans$, then the principal directions are the columns of the matrix $V$ in a [singular value decomposition](/dictionary/definitions/singular-value-decomposition) $B = U S V\trans$.
---
### Reducing the number of dimensions

Keeping only the first $m$ principal components of each data point replaces $d$ numbers with $m$ numbers, which is called _dimensionality reduction_.
The first $m$ principal components account for the fraction

$$\frac{\lambda_1 + \dots + \lambda_m}{\lambda_1 + \dots + \lambda_d}$$

of the total variance of the data, where $\lambda_k$ is the variance in the direction $\unitvect{v}_k$.
See [this example](/dictionary/examples/the-data-set-2-1-1-2-minus-1-minus-2-minus-2-minus-1), where the first principal component accounts for $90\%$ of the total variance.

### Principal component analysis and linear regression

[Linear regression](/dictionary/definitions/linear-regression) minimizes the sum of the squared _vertical_ distances from the data points to the line, because its purpose is to predict $y$ from $x$.
Principal component analysis minimizes the sum of the squared _perpendicular_ distances, and it treats $x$ and $y$ the same way.
The two methods usually choose different [lines](/dictionary/definitions/line).
See [this example](/dictionary/examples/the-data-set-2-1-1-2-minus-1-minus-2-minus-2-minus-1), where linear regression chooses $y = 0.8 x$ and principal component analysis chooses $y = x$.

### The units matter

The principal directions depend on the units of the data.
For example, if the first coordinate is a length, then changing its unit from meters to millimeters multiplies its variance by $10^6$, which turns the first principal direction toward the first coordinate axis.
If the coordinates have different units, then each coordinate is often divided by its [standard deviation](/dictionary/definitions/standard-deviation) before the analysis.

### Directions that are not unique

If $\unitvect{v}_k$ is a $k$th principal direction, then so is $-\unitvect{v}_k$.
If two [eigenvalues](/dictionary/definitions/eigenvalue) of the [covariance matrix](/dictionary/definitions/covariance) are equal, then there are infinitely many choices for their principal directions.
See [this example](/dictionary/examples/the-data-set-1-0-0-1-minus-1-0-0-minus-1), where every [unit vector](/dictionary/definitions/unit-vector) is a first principal direction.

### Terminology

Some authors call the direction $\unitvect{v}_k$ the $k$th principal component, instead of the number $(\vect{x}_i - \bar{\vect{x}}) \cdot \unitvect{v}_k$.
These numbers are also called _scores_.

Some authors divide by $n - 1$ instead of $n$ in the variance, as in the [sample variance](/dictionary/definitions/sample-variance).
This choice changes the [variances](/dictionary/definitions/variance) but not the principal directions.
