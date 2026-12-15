---
title: Correlation
term: correlation
applies_to: pairs of random variables and paired data
synonyms: [correlation coefficient, Pearson correlation, correlated]
levels:
  high-school:
    text: |-
      Consider two quantities measured together, such as the height and the weight of each person in a group.
      The quantities are _correlated_ if they tend to rise and fall together (positive correlation) or if one tends to rise when the other falls (negative correlation).
    figure:
      widget: correlation-cloud
      caption: |-
        Random data points with a chosen correlation.
        Move the slider to change the correlation.
      alt: "Many random points in the xy-plane whose correlation is set with a slider from −1 to 1. With a positive correlation, the points lie near a rising line, and with a negative correlation, near a falling line; the closer the correlation is to 1 or −1, the closer the points are to the line, and at 1 or −1 they lie on it. At correlation 0, y does not tend to rise or fall as x rises. Each change of the correlation, and a button, draws new random points."
  undergraduate:
    text: |-
      Consider [random variables](/dictionary/definitions/random-variable) $X$ and $Y$ with positive [standard deviations](/dictionary/definitions/standard-deviation) $\sigma_X$ and $\sigma_Y$.
      The _correlation_ of $X$ and $Y$ is their [covariance](/dictionary/definitions/covariance) scaled by the standard deviations:

      $$\rho(X, Y) = \frac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y}.$$

      The random variables $X$ and $Y$ are _uncorrelated_ if $\rho(X, Y) = 0$.
    figure:
      widget: regression
      params:
        show: [correlation]
        notation: random-variables
      caption: |-
        Data points and the correlation of the coordinates $X$ and $Y$ of a point chosen at random from them, with each point equally likely.
        Drag the points.
      alt: "Five data points that can be dragged on a grid, with dashed lines at the expected values of X and Y, the coordinates of a point chosen at random from them with each point equally likely. The correlation of X and Y is worked out as their covariance divided by the product of their standard deviations."
properties:
  - |-
    The correlation lies in $[-1, 1]$, and $\rho(X, Y) = \pm 1$ exactly when $Y = a X + b$ for constants $a \neq 0$ and $b$, with the sign of $a$.
  - |-
    Correlation measures only how close the relationship is to a straight line.
    For example, see [a random number $X$ uniform on $[-1, 1]$ and its square $Y = X^2$](/dictionary/examples/x-uniform-on-minus-1-1-and-its-square), for which $\rho(X, Y) = 0$, although $Y$ is determined by $X$.
  - |-
    The correlation does not depend on the units of $X$ and $Y$, unlike the [covariance](/dictionary/definitions/covariance).
---
