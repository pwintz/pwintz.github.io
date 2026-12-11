---
published: false
title: Extremum Seeking Control
term: extremum seeking control
applies_to: control systems
synonyms: [extremum seeking, ESC]
levels:
  undergraduate:
    context: control theory
    text: |-
      Consider a system with an input $\theta$ and a measured output $y$ such that, once transients die out, $y = J(\theta)$ for a function $J$ that has a maximum but is unknown.
      _Extremum seeking control_ is a feedback method that adjusts $\theta$ while the system runs, using only the measurements of $y$, to drive $\theta$ to a maximizer of $J$.
      The classic scheme adds a small sinusoid, called the _dither_, to an estimate $\hat{\theta}$ of the maximizer, and changes $\hat{\theta}$ at a rate proportional to the product of the sinusoid and the changes in $y$:

      $$\begin{aligned} \theta(t) &= \hat{\theta}(t) + a \sin(\omega t), \\ \dot{\hat{\theta}}(t) &= k \, \big(y(t) - \eta(t)\big) \sin(\omega t), \end{aligned}$$

      where $a$, $\omega$, and $k$ are positive constants, and $\eta$ follows the slow changes of $y$, by $\dot{\eta} = \omega_h (y - \eta)$, so that $y - \eta$ keeps only the fast changes of $y$.
      With $k < 0$, the scheme seeks a [minimizer](/dictionary/definitions/minimizer) instead.
    figure:
      widget: extremum-seeking
      caption: |-
        An extremum seeking controller finding the maximizer $\theta^{\ast}$ of $J$.
        Set $a$ and $k$, restart, or click the top plot to start $\hat{\theta}$ from another place.
      alt: "An animation of extremum seeking: the measured point moves back and forth along the graph of an unknown function J while the estimate of the maximizer climbs to the maximizer, as a plot of the estimate over time also shows. The dither's amplitude a and the gain k can be changed, and the estimate can be restarted from another place."
properties:
  - |-
    When the dither is small and $\hat{\theta}$ changes slowly compared with $\sin(\omega t)$, the average of $(y - \eta) \sin(\omega t)$ is about $(a/2) J^{\prime}(\hat{\theta})$, so that $\hat{\theta}$ moves approximately by [gradient](/dictionary/definitions/gradient) ascent on $J$:

    $$\dot{\hat{\theta}} \approx \frac{k a}{2} J^{\prime}(\hat{\theta}).$$
  - |-
    Like [gradient](/dictionary/definitions/gradient) ascent, extremum seeking control converges to a local maximizer of $J$ near its starting point, which need not be a global maximizer.
  - |-
    The dither keeps $\theta$ oscillating about $\hat{\theta}$ with [amplitude](/dictionary/definitions/amplitude) $a$, so the output stays a little below the maximum value of $J$.
  - |-
    Extremum seeking control solves an [optimization problem](/dictionary/definitions/optimization-problem) in real time.
    For example, see [maximum power point tracking of a solar panel by perturb and observe](/dictionary/examples/maximum-power-point-tracking-of-a-solar-panel-by-perturb-and-observe).
---
Extremum seeking is one of the oldest feedback methods: Leblanc used it in 1922 to keep the power transferred to an electric tram car at its maximum.
Krstić and Wang proved in 2000 that the classic scheme converges for a general class of nonlinear dynamic systems, which renewed interest in it.

Extremum seeking is used to maximize the power of solar panels and wind turbines, to tune combustion and chemical processes, and to steer vehicles to the source of a signal ([source seeking](/dictionary/definitions/source-seeking)).
