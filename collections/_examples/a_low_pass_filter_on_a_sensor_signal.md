---
title: 'A low-pass filter on a sensor signal'
level: high-school
is_not: [
  observer,
  filter_estimation,
  predictor
]
why:
  filter_estimation: >-
    A low-pass filter on a sensor signal is not a filter in the estimation sense, because the low-pass filter does not estimate an unknown state from measurements: the low-pass filter only smooths the signal.
  predictor: >-
    A low-pass filter on a sensor signal is not a predictor, because it does not estimate the future state of a system.
  observer: >-
    A low-pass filter on a sensor signal is not an observer, because it does not estimate the state of a system.
---
