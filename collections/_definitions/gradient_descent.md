---
# TODO: For the figure, show a 3D plot of f(x) above the xy-plane. Add animation. Allow starting point to be dragged. Allow changes to step size. Include a plot of the decrease in f(x_k)
title: Gradient Descent
term: gradient descent
applies_to: differentiable functions
synonyms: [steepest descent]
levels:
  high-school:
    text: |-
      Consider a function whose smallest value we want to find, like the lowest point of a hilly landscape.
      _Gradient descent_ is a method that finds a low point by starting somewhere and then repeatedly taking a small step downhill, in the direction in which the function decreases fastest.
  undergraduate:
    text: |-
      Consider a [differentiable](/dictionary/definitions/differentiable) function $f : \reals^n \to \reals$.
      _Gradient descent_ is the iterative method that starts from a point $x_0 \in \reals^n$ and computes the points

      $$x_{k+1} = x_k - \alpha \nabla f(x_k), \qquad k = 0, 1, 2, \dots,$$

      where $\nabla f$ is the [gradient](/dictionary/definitions/gradient) of $f$ and $\alpha > 0$ is a constant called the _step size_ (or _learning rate_).
    figure:
      widget: plane
      aspect: 16 / 9
      params:
        x: [-3.2, 3.2]
        y: [-1.7, 1.7]
        grid: false
        shapes:
          - { curve: ["sqrt(8) cos(t)", "sqrt(2) sin(t)"], t: [0, 6.2832], closed: true, color: 6 }
          - { curve: ["sqrt(2.88) cos(t)", "sqrt(0.72) sin(t)"], t: [0, 6.2832], closed: true, color: 6 }
          - { curve: ["sqrt(1.0368) cos(t)", "sqrt(0.2592) sin(t)"], t: [0, 6.2832], closed: true, color: 6 }
          - { curve: ["sqrt(0.37325) cos(t)", "sqrt(0.09331) sin(t)"], t: [0, 6.2832], closed: true, color: 6 }
          - { segment: [[2, 1], [1.2, -0.6]] }
          - { segment: [[1.2, -0.6], [0.72, 0.36]] }
          - { segment: [[0.72, 0.36], [0.432, -0.216]] }
          - { segment: [[0.432, -0.216], [0.2592, 0.1296]] }
          - { segment: [[0.2592, 0.1296], [0.15552, -0.07776]] }
          - { point: [2, 1], label: 'x_0', label_side: e }
          - { point: [1.2, -0.6], label: 'x_1', label_side: s }
          - { point: [0.72, 0.36], label: 'x_2', label_side: n }
          - { point: [0.432, -0.216] }
          - { point: [0.2592, 0.1296] }
          - { point: [0.15552, -0.07776] }
          - { point: [0, 0], color: 1, label: 'x^{\ast}', label_side: w }
      caption: |-
        Level curves of $f(x, y) = x^2 + 4 y^2$ (gray), and the points $x_0 = (2, 1)$, $x_1$, $x_2$, … of gradient descent with the step size $\alpha = 0.2$ (blue), which zigzag toward the minimizer $x^{\ast} = (0, 0)$ (orange).
      alt: "Nested ellipses, the level curves of f(x, y) = x^2 + 4y^2, and the points of gradient descent from (2, 1) with step size 0.2, which cross from one side of the long axis to the other at each step while they approach the minimizer at the origin."
properties:
  - |-
    The negative [gradient](/dictionary/definitions/gradient) $-\nabla f(x_k)$ points in the direction in which $f$ decreases fastest, so for a small enough step size $\alpha$, each step decreases $f$, unless $\nabla f(x_k) = 0$.
  - |-
    If $\nabla f$ is [Lipschitz continuous](/dictionary/definitions/lipschitz-continuous) with constant $L$ and $0 < \alpha < 2 / L$, then

    $$f(x_{k+1}) \leq f(x_k) - \alpha \Big(1 - \frac{L \alpha}{2}\Big) \norm{\nabla f(x_k)}^2.$$
  - |-
    The points $x_k$ of gradient descent can converge to a local [minimizer](/dictionary/definitions/minimizer) of $f$ that is not a global minimizer, or to another critical point, where $\nabla f = 0$.
  - |-
    As the step size $\alpha$ goes to $0$, the points $x_k$ at the times $t = k \alpha$ approach the solution of the _gradient flow_

    $$\dot{x} = -\nabla f(x).$$
---
_Gradient ascent_ takes steps in the direction of $+\nabla f(x_k)$ instead, to find a maximizer.

_Stochastic gradient descent_, which trains most neural networks, replaces $\nabla f(x_k)$ by an estimate computed from a [random sample](/dictionary/definitions/random-sample) of the data.
For example, see [training a neural network by gradient descent on its loss](/dictionary/examples/training-a-neural-network-by-gradient-descent).
