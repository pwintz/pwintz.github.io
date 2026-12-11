---
title: '$f(t, x) = t x^2$ along the path $x(t) = e^t$'
level: high-school
description: >-
  The one-variable function $g(t) = f(t, e^t) = t e^{2t}$ is the composition of $f(x, t)$ and $x(t)$.
values:
  ordinary_derivative: 'For $g(t) = f(t, e^t) = t e^{2t}$, $g^{\prime}(t) = e^{2t} + 2 t e^{2t}$'
  total_derivative: '$\frac{\diff{}}{\dt} f(t, e^t) = e^{2t} + 2 t e^{2t}$'
why:
  total_derivative: |-
    The total derivative of $f(t, x) = t x^2$ along the path $x(t) = e^t$ is $e^{2t} + 2 t e^{2t}$, because, by the chain rule,

    $$\frac{\diff{}}{\dt} f(t, x(t)) = \frac{\partial f}{\partial t} + \frac{\partial f}{\partial x} x^{\prime}(t) = e^{2t} + (2 t e^t)(e^t).$$
  ordinary_derivative: >-
    Along the path, $g(t) = f(t, e^t)$ is a function of one variable, so it has an ordinary derivative.
---
