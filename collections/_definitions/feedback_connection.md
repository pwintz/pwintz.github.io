---
published: false
title: Feedback Connection
term: feedback connection
applies_to: systems with inputs and outputs
synonyms: [feedback interconnection]
levels:
  undergraduate:
    context: block diagrams
    text: |-
      Consider two systems: the first with input $u_1$ and output $y_1$, and the second with input $u_2$ and output $y_2$.
      In the _feedback connection_ of the two systems, the output of the first system is the input of the second system, and the output of the second system is subtracted from an [external input](/dictionary/definitions/exogenous-input) $r$ to give the input of the first system:

      $$u_2 = y_1, \quad u_1 = r - y_2.$$

      The feedback connection is the system with input $r$ and output $y_1$.
    figure:
      widget: diagram
      aspect: 5 / 2.4
      params:
        choice_label: 'The systems are'
        choices:
          - label: In a feedback connection
            nodes:
              - { id: r, text: "r", x: 0, y: 0, shape: text }
              - { id: sum, text: "", x: 1.1, y: 0, shape: circle }
              - { id: g1, text: "first system", x: 3.7, y: 0 }
              - { id: y, text: "y₁", x: 6.9, y: 0, shape: text }
              - { id: g2, text: "second system", x: 3.7, y: 1.3 }
            edges:
              - { from: r, to: sum, head: "+" }
              - { from: sum, to: g1, text: "u₁ = r − y₂" }
              - { from: g1, to: y }
              - { from: g1, to: g2, via: [[5.7, 0], [5.7, 1.3]], text: "u₂ = y₁" }
              - { from: g2, to: sum, via: [[1.1, 1.3]], text: "y₂", head: "−" }
          - label: Not in a feedback connection (in series)
            nodes:
              - { id: u, text: "u₁", x: 0, y: 0, shape: text }
              - { id: g1, text: "first system", x: 1.6, y: 0 }
              - { id: g2, text: "second system", x: 5.0, y: 0 }
              - { id: y, text: "y₂", x: 6.9, y: 0, shape: text }
            edges:
              - { from: u, to: g1 }
              - { from: g1, to: g2, text: "y₁ = u₂" }
              - { from: g2, to: y }
      alt: "Two systems, connected in one of two ways that the reader chooses. In a feedback connection: the output y1 of the first system is the input u2 of the second system, and the output y2 of the second system is subtracted from the external input r to give the input u1 of the first system; the output of the feedback connection is y1. Not in a feedback connection: the output y1 of the first system is the input u2 of the second system, but the output y2 of the second system does not return to the first, which is a series connection."
properties:
  - |-
    If the two systems are linear and [time-invariant](/dictionary/definitions/time-invariant), with [transfer functions](/dictionary/definitions/transfer-function) $G_1(s)$ and $G_2(s)$, then the transfer function of the feedback connection is

    $$G(s) = \frac{G_1(s)}{1 + G_1(s) G_2(s)}.$$
  - |-
    The [closed-loop](/dictionary/definitions/closed-loop) [poles](/dictionary/definitions/pole) of a feedback connection are the roots of the [characteristic equation](/dictionary/definitions/characteristic-equation)

    $$1 + G_1(s) G_2(s) = 0.$$
  - |-
    A feedback connection is a [negative feedback](/dictionary/definitions/negative-feedback) loop, with the first system as the system and the second system as the sensor.
---
### Positive Feedback Connection

If the output of the second system is added to $r$ instead of subtracted, so that $u_1 = r + y_2$, then the connection is a _positive feedback connection_, with the [transfer function](/dictionary/definitions/transfer-function) $G_1/(1 - G_1 G_2)$.

### Unity Feedback

If the second system passes its input through unchanged, so that $y_2 = y_1$ and $G_2 = 1$, then the feedback connection is a _unity feedback_ loop, with the [transfer function](/dictionary/definitions/transfer-function) $G_1/(1 + G_1)$.
A loop with a [controller](/dictionary/definitions/controller) $C$ and a plant $P$ in [series](/dictionary/definitions/series-connection), inside unity feedback, has the [loop transfer function](/dictionary/definitions/loop-transfer-function) $L = P C$ and the transfer function $L/(1 + L)$ from the reference to the output.

### Feedback vs. Series

A feedback connection contains the series path $u_2 = y_1$ from the first system to the second, but the output of the second system also returns to the input of the first.
So the transfer function of a feedback connection is not a product of $G_1$ and $G_2$.
At a [frequency](/dictionary/definitions/frequency-oscillation) $\omega$ such that $\abs{L} < 1$, where $L = G_1(i \omega) G_2(i \omega)$, the [frequency response](/dictionary/definitions/frequency-response) of the connection is the sum

$$G_1(i \omega) \bigl(1 - L + L^2 - \cdots\bigr)$$

of the signal's trips around the loop: the signal passes through the first system, then around the loop once, twice, and so on, with the sign changing on each trip.
