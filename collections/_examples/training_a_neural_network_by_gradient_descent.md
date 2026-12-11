---
published: false
title: 'Training a neural network by gradient descent on its loss'
level: undergraduate
is: [
  optimization_problem,
  gradient_descent
]
is_not: [extremum_seeking_control]
why:
  optimization_problem: >-
    Training a neural network is an optimization problem: the feasible set is the set of the network's weights, and the objective function is the network's loss on the training data, which is minimized.
  gradient_descent: >-
    Training a neural network by gradient descent on its loss is gradient descent: at each step, the weights move against the gradient of the loss, scaled by the learning rate.
  extremum_seeking_control: >-
    Training a neural network by gradient descent is not extremum seeking control, because the gradient of the loss is computed from the network's formula (by backpropagation), not estimated by perturbing a running system and measuring its output.
---
