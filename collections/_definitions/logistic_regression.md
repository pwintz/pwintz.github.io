---
published: false
title: Logistic Regression
term: logistic regression
applies_to: data
levels:
  high-school:
    text: |-
      Consider data in which each input $x$ has an outcome of "yes" or "no," written $1$ or $0$.
      _Logistic regression_ is the method of modeling the [probability](/dictionary/definitions/probability) of "yes" as the S-shaped [logistic function](/dictionary/definitions/logistic-function)

      $$p(x) = \frac{1}{1 + e^{-(a + b x)}}$$

      and choosing the numbers $a$ and $b$ that make the observed outcomes as probable as possible.
    figure:
      widget: logistic-regression
      alt: "Data points whose outcomes are 0 or 1, which can be dragged, and the S-shaped curve p(x) fitted to them. A box gives a and b and the probability of the observed outcomes. Sliders move a and b away from the best fit, which lowers the probability, and spring back when released. When the 0s and the 1s are separated, no curve fits best, and the figure shows the step that steeper curves approach."
  undergraduate:
    context: statistics
    text: |-
      Consider data $(x_1, y_1), \dots, (x_n, y_n)$, where each input $x_i \in \reals^d$ is a vector of features and each outcome $y_i$ is $0$ or $1$.
      _Logistic regression_ is the method of modeling the [probability](/dictionary/definitions/probability) that $y_i = 1$ as

      $$p(x_i) = \sigma(\beta_0 + \beta\trans x_i), \qquad \text{where } \sigma(z) = \frac{1}{1 + e^{-z}},$$

      and choosing the parameters $\beta_0$ and $\beta$ that maximize the [likelihood](/dictionary/definitions/likelihood) of the observed outcomes.
    figure:
      widget: logistic-regression
      params:
        notation: beta
      alt: "Data points with one feature x and outcomes 0 or 1, which can be dragged, and the curve p(x) = σ(β₀ + β₁x) fitted to them. A box gives β₀ and β₁ and the likelihood of the observed outcomes. Sliders move β₀ and β₁ away from the best fit, which lowers the likelihood, and spring back when released. When the 0s and the 1s are separated, no parameters maximize the likelihood, and the figure shows the step that steeper curves approach."
properties:
  - |-
    In logistic regression, the log-odds is a linear function of $x$:

    $$\ln \left(\frac{p(x)}{1 - p(x)}\right) = \beta_0 + \beta\trans x.$$
  - |-
    The log-likelihood of logistic regression is concave, but its maximizer has no closed-form [formula](/dictionary/definitions/formula), so the parameters are computed numerically.
  - |-
    If a hyperplane separates the inputs with $y_i = 0$ from the inputs with $y_i = 1$, then no parameters maximize the likelihood.
  - |-
    Logistic regression is used for classification by predicting "yes" when $p(x) \geq \frac{1}{2}$, which happens when $\beta_0 + \beta\trans x \geq 0$.
---
Despite the name "[regression](/dictionary/definitions/regression)," logistic regression is mostly used for [classification](/dictionary/definitions/classification).
See [Regression vs. Classification](/dictionary/distinctions/regression-vs-classification).
