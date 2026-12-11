---
published: false
title: 'The 7-chip Barker code: the pulse $s(t)$ with the values $+1, +1, +1, -1, -1, +1, -1$ on seven intervals of length $1$'
level: undergraduate
figure:
  widget: matched-filter
  params:
    mode: auto
    pulse: barker
    tau: 2
  caption: |-
    The Barker code $s(t)$, its copy $s(t + \tau)$, and their product (shaded), whose signed area is $R_s(\tau)$; below, the autocorrelation $R_s$.
    Set $\tau$.
  alt: "The 7-chip Barker code, a pulse of seven chips of +1 and −1, a copy of it shifted by tau, and their product, whose signed area is the autocorrelation at tau; below, the autocorrelation as a function of tau, with a peak of 7 at tau = 0 and values between −1 and 1 at every other whole-chip shift. The shift tau can be changed."
values:
  autocorrelation: '$R_s(0) = 7$, and $\abs{R_s(k)} \leq 1$ for every integer $k \neq 0$'
why:
  autocorrelation: >-
    The autocorrelation of the 7-chip Barker code is $R_s(0) = 7$, the sum of the squares of its seven chips, and its values at whole-chip shifts $k \neq 0$ are $0$ or $-1$, because the code was chosen so that each shifted copy agrees with the code on almost as many chips as it disagrees.
---
A Barker code is a sequence of $+1$s and $-1$s whose autocorrelation at every nonzero whole-chip shift is $-1$, $0$, or $1$.
Barker codes are known only for the lengths $2$, $3$, $4$, $5$, $7$, $11$, and $13$.
