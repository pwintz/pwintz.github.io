---
published: false
title: 'A radar finding the delay of the echo of its pulse, to measure the distance to an airplane'
level: undergraduate
is: [matched_filter, cross_correlation]
why:
  cross_correlation: >-
    A radar finding the delay of the echo of its pulse computes the cross-correlation of the pulse that it sent with the signal that it receives, which peaks at the delay of the echo.
  matched_filter: >-
    A radar finding the delay of the echo of its pulse uses a matched filter, because the radar knows the pulse that it sent, and the matched filter for that pulse gives the largest signal-to-noise ratio for finding the pulse in the noisy received signal.
---
The distance to the airplane is $c \, d / 2$, where $d$ is the delay and $c$ is the speed of light, because the pulse travels to the airplane and back.
