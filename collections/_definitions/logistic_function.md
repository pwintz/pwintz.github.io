---
title: Logistic Function
term: logistic function
applies_to: real numbers
synonyms: [logistic curve, sigmoid function, standard logistic function, '$\sigma$']
levels:
  high-school:
    text: |-
      The _logistic function_ is the function

      $$\sigma(z) = \frac{1}{1 + e^{-z}}.$$

      Its graph, called the _logistic curve_, is an S-shaped curve that rises from near $0$ for large negative $z$ to near $1$ for large positive $z$.
    figure:
      widget: function-plot
      params:
        var: z
        x: [-6, 6]
        y: [-0.2, 1.2]
        y_var: '\sigma(z)'
        curves:
          - { f: "1/(1 + exp(-z))", color: 0, label: '\sigma', label_at: 3 }
        probe:
          at: 1
          overlay: true
          values:
            - { curve: 0, tex: '\sigma(@) = \dfrac{1}{1 + e^{-@}}' }
      alt: "The graph of the logistic function σ(z) = 1/(1 + e^(−z)) for z from −6 to 6, an S-shaped curve that rises from near 0 to near 1 and crosses 1/2 at z = 0. The reader drags z along the horizontal axis, and a box puts its value into the formula, such as σ(1.00) = 1/(1 + e^(−1.00)) = 0.73."
  undergraduate:
    text: |-
      Consider numbers $L > 0$, $k > 0$, and $x_0$.
      The _logistic function_ with maximum $L$, growth rate $k$, and midpoint $x_0$ is the function

      $$f(x) = \frac{L}{1 + e^{-k (x - x_0)}}.$$

      The _standard logistic function_ $\sigma$ is the logistic function with $L = 1$, $k = 1$, and $x_0 = 0$.
    figure:
      widget: function-plot
      params:
        x: [-6, 6]
        y: [-0.2, 2.7]
        y_var: 'f(x)'
        controls_above: true
        sliders:
          - { name: L, tex: L, min: 0.5, max: 2.5, value: 2, color: 1 }
          - { name: k, tex: k, min: 0.2, max: 4, value: 1, color: 2 }
          - { name: c, tex: 'x_0', min: -3, max: 3, value: 1, color: 8 }
        formula: 'f(x) = \dfrac{@L}{1 + e^{-@k (x - @c)}}'
        curves:
          - { f: "L", color: 1, dash: true, label: 'L', label_at: -5 }
          - { f: "L/(1 + exp(-k (x - c)))", color: 0 }
        points:
          - { at: ["c", "L/2"], label: '(\plotcolor{8}{x_0}, \plotcolor{1}{L}/2)', label_side: "se" }
      alt: "The graph of the logistic function f(x) = L/(1 + e^(−k(x − x₀))) for x from −6 to 6, an S-shaped curve that rises from near 0 to near its maximum L, drawn as a dashed line, with its midpoint (x₀, L/2) marked. The reader sets L, k, and x₀ with sliders above the plot, and a box gives the formula of f with their values: L stretches the curve up and down, k makes it steeper or flatter, and x₀ moves it left and right."
properties:
  - |-
    The logistic function satisfies

    $$\sigma(-z) = 1 - \sigma(z).$$
  - |-
    The derivative of the logistic function is

    $$\sigma^{\prime}(z) = \sigma(z) \bigl(1 - \sigma(z)\bigr).$$
  - |-
    The [inverse](/dictionary/definitions/inverse-function) of the logistic function is the logit function

    $$\sigma\invs(p) = \ln \left(\frac{p}{1 - p}\right), \qquad 0 < p < 1.$$
  - |-
    The logistic function $f(t) = L / \bigl(1 + e^{-k (t - t_0)}\bigr)$ solves the logistic equation

    $$N^{\prime}(t) = k N(t) \left(1 - \frac{N(t)}{L}\right).$$
---
The logistic function models the [probability](/dictionary/definitions/probability) of "yes" in [logistic regression](/dictionary/definitions/logistic-regression), because its values are between $0$ and $1$.

The logistic function is a shifted and scaled hyperbolic tangent:

$$\sigma(z) = \frac{1 + \tanh(z / 2)}{2}.$$
