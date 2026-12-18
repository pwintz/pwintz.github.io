---
published: false
title: 'A robot that learns to walk by changing the weights of a neural network that chooses its motor commands, in the direction that increases its average reward'
level: undergraduate
description: >-
  The reward is larger when the robot moves forward farther without falling.
  This method of learning is called a _policy gradient_ method.
is: [
  machine_learning,
  reinforcement_learning
]
is_not: [q_learning]
why:
  machine_learning: >-
    A robot that learns to walk by a policy gradient method is machine learning, because it chooses the weights of its neural network by using the data from its attempts.
  reinforcement_learning: >-
    A robot that learns to walk by a policy gradient method is reinforcement learning, because it improves the way it acts only from the rewards that it receives for its own movements.
  q_learning: >-
    A robot that learns to walk by a policy gradient method does not use Q-learning, because it changes its rule for choosing actions directly, instead of estimating the value $Q(s, a)$ of each action in each state.
---
