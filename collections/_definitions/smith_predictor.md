---
published: false
title: Smith Predictor
term: Smith predictor
applies_to: control of plants with time delays
# TODO(review): background drafted by Claude; review, then uncomment.
# background: |-
#   A [time delay](/dictionary/definitions/time-delay-system), such as the time that hot water takes to travel down a pipe, makes [feedback](/dictionary/definitions/feedback) hard: the controller reacts to out-of-date measurements, and a fast controller can make the [closed loop](/dictionary/definitions/closed-loop) unstable.
#   A Smith predictor uses a model of the plant to predict the output without the delay, so the controller can be designed as if the delay were not there.
levels:
  undergraduate:
    text: |-
      Consider a stable plant with a time delay $\tau$ and the [transfer function](/dictionary/definitions/transfer-function) $P(s) = P_0(s) e^{-s \tau}$, and a [controller](/dictionary/definitions/controller) $C_0(s)$ designed for the plant $P_0(s)$ without the delay.
      A _Smith predictor_ is the controller that uses a model of the plant to predict the output without the delay, and feeds back the prediction, corrected by the difference between the [measured output](/dictionary/definitions/output-control-system) and the delayed prediction.
      Its transfer function is

      $$C(s) = \frac{C_0(s)}{1 + C_0(s) P_0(s) \bigl(1 - e^{-s \tau}\bigr)}.$$
properties:
  - |-
    If the model of the plant is exact, then the [closed-loop](/dictionary/definitions/closed-loop) [transfer function](/dictionary/definitions/transfer-function) from the reference to the output is

    $$\frac{C_0(s) P_0(s)}{1 + C_0(s) P_0(s)} e^{-s \tau},$$

    so the delay is removed from the characteristic equation and only delays the response.
  - |-
    A Smith predictor cannot be used with an unstable plant $P_0$: the [closed loop](/dictionary/definitions/closed-loop) is then not internally stable, even if the [transfer function](/dictionary/definitions/transfer-function) from the reference to the output is stable.
  - |-
    If the delay in the model differs from the true delay, then the [closed loop](/dictionary/definitions/closed-loop) can become unstable, so a Smith predictor needs an accurate model of the delay.
---
The Smith predictor was introduced by Otto J. M. Smith in 1957.
It is a special case of the [internal model control](/dictionary/definitions/youla-parameterization) structure.
