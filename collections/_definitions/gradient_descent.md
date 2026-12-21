---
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
      _Gradient descent_ is the iterative method that starts from a point $\vect{x}_0 \in \reals^n$ and computes the points

      $$\vect{x}_{k+1} = \vect{x}_k - \alpha \nabla f(\vect{x}_k), \qquad k = 0, 1, 2, \dots,$$

      where $\nabla f$ is the [gradient](/dictionary/definitions/gradient) of $f$ and $\alpha > 0$ is a constant called the _step size_ (or _learning rate_).
    figure:
      widget: gradient-descent
      params:
        start: [2, 1]
        alpha: 0.2
      alt: "A 3D view of the graph of f(x, y) = x^2 + 4y^2, a bowl, over the plane, with an animation of the points x_0, x_1, x_2, … of gradient descent on the plane and on the graph, and beside it a plot of f(x_k) against k. With the step size α = 0.2, the points zigzag across the long axis of the bowl toward the minimizer (0, 0), and f(x_k) decreases at each step. The reader drags x_0, turns the view, and changes α; for α above 1/4 the steps overshoot by more each time, and the points diverge."
properties:
  - |-
    The negative [gradient](/dictionary/definitions/gradient) $-\nabla f(\vect{x}_k)$ points in the direction in which $f$ decreases fastest, so for a small enough step size $\alpha$, each step decreases $f$, unless $\nabla f(\vect{x}_k) = \vect{0}$.
  - |-
    If $\nabla f$ is [Lipschitz continuous](/dictionary/definitions/lipschitz-continuous) with constant $L$ and $0 < \alpha < 2 / L$, then

    $$f(\vect{x}_{k+1}) \leq f(\vect{x}_k) - \alpha \Big(1 - \frac{L \alpha}{2}\Big) \norm{\nabla f(\vect{x}_k)}^2.$$
  - |-
    The points $\vect{x}_k$ of gradient descent can converge to a local [minimizer](/dictionary/definitions/minimizer) of $f$ that is not a global minimizer, or to another critical point, where $\nabla f = \vect{0}$.
  - |-
    As the step size $\alpha$ goes to $0$, the points $\vect{x}_k$ at the times $t = k \alpha$ approach the solution of the _gradient flow_

    $$\dot{\vect{x}} = -\nabla f(\vect{x}).$$
---
_Gradient ascent_ takes steps in the direction of $+\nabla f(\vect{x}_k)$ instead, to find a maximizer.

_Stochastic gradient descent_, which trains most neural networks, replaces $\nabla f(\vect{x}_k)$ by an estimate computed from a [random sample](/dictionary/definitions/random-sample) of the data.
For example, see [training a neural network by gradient descent on its loss](/dictionary/examples/training-a-neural-network-by-gradient-descent).
