---
published: false
title: Sensitivity Function
term: sensitivity function
applies_to: feedback loops
synonyms: ['$S(s)$', sensitivity transfer function]
levels:
  undergraduate:
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) loop with the [loop transfer function](/dictionary/definitions/loop-transfer-function) $L(s) = P(s) C(s)$, where $P$ is the plant and $C$ is the [controller](/dictionary/definitions/controller).
      The _sensitivity function_ of the loop is

      $$S(s) = \frac{1}{1 + L(s)}.$$
properties:
  - |-
    The sensitivity function is the [closed-loop](/dictionary/definitions/closed-loop) [transfer function](/dictionary/definitions/transfer-function) from the reference $r$ to the error $e = r - y$, and from a [disturbance](/dictionary/definitions/disturbance) added to the output to the output.
  - |-
    The sensitivity function and the [complementary sensitivity function](/dictionary/definitions/complementary-sensitivity-function) $T$ add up to $1$:

    $$S(s) + T(s) = 1.$$
  - |-
    At a [frequency](/dictionary/definitions/frequency-oscillation) $\omega$ such that $\abs{S(i \omega)} < 1$, feedback reduces the effect of [disturbances](/dictionary/definitions/disturbance), and at a frequency $\omega$ such that $\abs{S(i \omega)} > 1$, feedback amplifies it.
---
Franklin, Powell, and Emami-Naeini write the sensitivity function as $\mathcal{S} = 1/(1 + G D_c)$, with the plant $G$ and the [controller](/dictionary/definitions/controller) $D_c$.

"Sensitivity" also has a general meaning: the sensitivity of a quantity $T$ to a parameter $G$ is the ratio of their relative changes, $\mathcal{S}_G^T = (dT/T)/(dG/G)$.
The sensitivity function is the sensitivity of the [closed loop](/dictionary/definitions/closed-loop) to the plant.

For systems with several inputs and outputs, the _output sensitivity_ is $(I + P C)\invs$ and the _input sensitivity_ is $(I + C P)\invs$.

### Sensitivity to the Plant

The sensitivity function measures how sensitive the [closed-loop](/dictionary/definitions/closed-loop) [transfer function](/dictionary/definitions/transfer-function) $T = L/(1 + L)$ is to relative changes of the plant:

$$\frac{dT/T}{dP/P} = S.$$

This is the reason for the name.

### Peak Sensitivity and Stability Margins

The peak $M_s = \max_{\omega} \abs{S(i \omega)}$ is the inverse of the shortest distance from the [Nyquist plot](/dictionary/definitions/nyquist-plot) of $L$ to the point $-1$, because $\abs{1 + L(i \omega)}$ is the distance from $L(i \omega)$ to $-1$.
A small peak guarantees good margins: the [gain margin](/dictionary/definitions/gain-margin) is at least $M_s/(M_s - 1)$, and the [phase margin](/dictionary/definitions/phase-margin) is at least $2 \arcsin\bigl(1/(2 M_s)\bigr)$.

### Bode's Sensitivity Integral

_Bode's sensitivity integral:_ If $L(s)$ has no poles with positive real part, the [closed loop](/dictionary/definitions/closed-loop) is stable, and the denominator of $L$ has [degree](/dictionary/definitions/degree-of-polynomial) at least $2$ more than its numerator, then

$$\int_0^{\infty} \ln \abs{S(i \omega)} \diff{\omega} = 0,$$

so pushing $\abs{S}$ below $1$ at some frequencies pushes it above $1$ at others (the _waterbed effect_).
