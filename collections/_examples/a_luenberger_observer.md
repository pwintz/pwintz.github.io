---
title: 'A Luenberger observer'
definition: luenberger_observer
level: undergraduate
is: [
  observer,
  estimator
]
is_not: [predictor]
why:
  observer: >-
    A Luenberger observer $\dot{\hat{\vect{x}}} = A \hat{\vect{x}} + B \vect{u} + L (\vect{y} - C \hat{\vect{x}})$, for $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ and $\vect{y} = C \vect{x}$, is an observer when $A - L C$ is Hurwitz, because then its estimation error converges to zero.
  predictor: >-
    A Luenberger observer is not a predictor, because it estimates the present, not the future.
  estimator: >-
    A Luenberger observer is an estimator, because it computes an estimate of the current state of a system from its inputs and outputs.
---
