---
published: false
title: Lag Compensator
term: lag compensator
applies_to: controllers
synonyms: [phase-lag compensator]
levels:
  undergraduate:
    context: frequency-domain control design
    text: |-
      A _lag compensator_ is a controller with a [transfer function](/dictionary/definitions/transfer-function) of the form

      $$C(s) = k \, \frac{s + z}{s + p},$$

      where $k > 0$ and $0 < p < z$.
      The [pole](/dictionary/definitions/pole) of $C$, at $s = -p$, is closer to the origin than the zero of $C$, at $s = -z$.
properties:
  - |-
    The phase of the [frequency](/dictionary/definitions/frequency-oscillation) response $C(i \omega)$ of a lag compensator is negative at every frequency $\omega > 0$, so a sinusoidal input produces an output that lags behind the input.
    The phase is most negative at $\omega = \sqrt{z p}$, where its value $\varphi_{\min}$ satisfies

    $$\sin \varphi_{\min} = -\frac{z - p}{z + p}.$$
  - |-
    The gain $\abs{C(i \omega)}$ of a lag compensator decreases with the [frequency](/dictionary/definitions/frequency-oscillation), from $k z / p$ at $\omega = 0$ toward $k$ as $\omega \to \infty$.
  - |-
    A lag compensator whose zero and pole are well below the crossover [frequency](/dictionary/definitions/frequency-oscillation) of the loop multiplies the gain of the loop at low frequencies by $z / p$, which divides the [steady-state](/dictionary/definitions/steady-state) error by about $z / p$, while changing the gain and phase near the crossover frequency only a little.
  - |-
    At frequencies well above $p$, a lag compensator is close to [proportional–integral control](/dictionary/definitions/proportional-integral-control), because

    $$C(s) = k \, \frac{s + z}{s + p} \approx k \, \frac{s + z}{s} = k + \frac{k z}{s} \quad \text{for } \abs{s} \gg p.$$
  - |-
    A lag compensator is a [linear controller](/dictionary/definitions/linear-controller) and [dynamic feedback](/dictionary/definitions/dynamic-feedback).
---
The name comes from the phase: for a sinusoidal input, the output of a lag compensator reaches its peaks later than the input does.
