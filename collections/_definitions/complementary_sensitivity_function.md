---
published: false
title: Complementary Sensitivity Function
term: complementary sensitivity function
applies_to: feedback loops
synonyms: ['$T(s)$', complementary sensitivity transfer function]
levels:
  undergraduate:
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) loop with the [loop transfer function](/dictionary/definitions/loop-transfer-function) $L(s) = P(s) C(s)$, where $P$ is the plant and $C$ is the [controller](/dictionary/definitions/controller).
      The _complementary sensitivity function_ of the loop is

      $$T(s) = \frac{L(s)}{1 + L(s)}.$$
properties:
  - |-
    The complementary sensitivity function is the [closed-loop](/dictionary/definitions/closed-loop) [transfer function](/dictionary/definitions/transfer-function) from the reference $r$ to the output $y$.
  - |-
    If [measurement noise](/dictionary/definitions/measurement-noise) $n$ is added to the [measured output](/dictionary/definitions/output-control-system), then the noise reaches the output through $-T$:

    $$Y(s) = T(s) R(s) - T(s) N(s).$$
  - |-
    The [sensitivity function](/dictionary/definitions/sensitivity-function) $S$ and the complementary sensitivity function add up to $1$, which is the reason for the name "complementary":

    $$S(s) + T(s) = 1.$$
  - |-
    _Robust stability:_ If the true plant is $P(s) \bigl(1 + W(s) \Delta(s)\bigr)$ for a stable weight $W$ and an unknown stable $\Delta$ such that $\abs{\Delta(i \omega)} \leq 1$ at every [frequency](/dictionary/definitions/frequency-oscillation), then the loop stays stable for every such $\Delta$ if and only if

    $$\abs{W(i \omega) T(i \omega)} < 1 \quad \text{for every } \omega.$$
  - |-
    Because $S + T = 1$, the two functions cannot both be small at the same [frequency](/dictionary/definitions/frequency-oscillation).
    A typical design makes $\abs{S}$ small at low frequencies, for [tracking](/dictionary/definitions/tracking) and [disturbance](/dictionary/definitions/disturbance) rejection, and $\abs{T}$ small at high frequencies, for noise rejection and robustness.
---
The letter $T$ is also used for the sampling period and for time, and some books write the [closed-loop](/dictionary/definitions/closed-loop) [transfer function](/dictionary/definitions/transfer-function) as $G_{cl}$ or $H$ instead.
