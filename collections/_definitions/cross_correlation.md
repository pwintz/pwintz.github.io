---
published: false
title: Cross-Correlation (of Signals)
term: cross-correlation
applies_to: pairs of signals
synonyms: ['$R_{xy}(\tau)$']
levels:
  undergraduate:
    context: signal processing
    text: |-
      Consider real signals $x(t)$ and $y(t)$ such that $\int_{-\infty}^{\infty} x(t)^2 \dt$ and $\int_{-\infty}^{\infty} y(t)^2 \dt$ are finite.
      The _cross-correlation_ of $x$ and $y$ is the function of the shift $\tau$

      $$R_{xy}(\tau) = \int_{-\infty}^{\infty} x(t) \, y(t + \tau) \dt,$$

      which measures how much $y$, shifted earlier by $\tau$, looks like $x$.
    figure:
      widget: matched-filter
      params:
        mode: cross
        tau: 1
      caption: |-
        A pulse $s(t)$ (blue), a received signal $r(t + \tau)$ shifted by $\tau$ (orange), and their product (shaded), whose signed area is $R_{sr}(\tau)$; below, the cross-correlation $R_{sr}$ (violet).
        Set $\tau$, the delay $d$ of the pulse in $r$, and the noise level $\sigma$.
      alt: "A pulse, and a received signal that contains the pulse delayed by d plus noise, shifted by tau; their product, whose signed area is the cross-correlation at tau; and below, the cross-correlation as a function of tau, which peaks near tau = d. The shift, the delay, and the noise level can be changed."
properties:
  - |-
    If $y(t) = x(t - d)$, then $R_{xy}(\tau) = R_x(\tau - d)$, where $R_x$ is the [autocorrelation](/dictionary/definitions/autocorrelation) of $x$, so the cross-correlation peaks at the delay $\tau = d$.
  - |-
    Swapping the signals reverses the shift: $R_{yx}(\tau) = R_{xy}(-\tau)$.
  - |-
    The cross-correlation is a [convolution](/dictionary/definitions/convolution) with the first signal reversed in time: $R_{xy} = \tilde{x} \ast y$, where $\tilde{x}(t) = x(-t)$.
---
Conventions differ: some authors define the cross-correlation as $\int x(t + \tau) \, y(t) \dt$, which is $R_{xy}(-\tau)$ in the convention here, so check which signal is shifted.
For complex signals, one factor is conjugated.
