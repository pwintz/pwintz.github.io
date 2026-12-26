---
published: false
title: 'Identifying a first-order model $G(s) = K/(\tau s + 1)$ of a DC motor from its step response'
level: undergraduate
description: >-
  Applying a step in [voltage](/dictionary/definitions/voltage) to a DC motor, recording the motor's speed, fitting the gain $K$ and the time constant $\tau$ of the transfer function $G(s) = K/(\tau s + 1)$ from the voltage to the speed, and checking the fitted model against the speeds recorded in a second experiment.
is: [
  parameter_estimation,
  system_identification
]
why:
  parameter_estimation: >-
    Identifying a first-order model of a DC motor from its step response is parameter estimation, once the model structure is chosen: the gain $K$ and the time constant $\tau$ are unknown constants of the model $G(s) = K/(\tau s + 1)$, and they are fitted to the recorded speeds, such as by least squares.
  system_identification: >-
    Identifying a first-order model of a DC motor from its step response is system identification: it chooses a model structure, the first-order transfer functions, fits a model in that structure to input and output data from the motor, and validates the model on data from a second experiment.
---
