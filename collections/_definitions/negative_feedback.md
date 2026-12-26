---
published: false
title: Negative Feedback
term: negative feedback
applies_to: feedback loops
levels:
  undergraduate:
    context: block diagrams
    text: |-
      Consider a system with input $u$ and output $y$, and a sensor that measures the output and gives the measurement $y_m$.
      In a _negative feedback_ loop, the measurement is subtracted from a reference $r$ to give the input of the system:

      $$u = r - y_m.$$
    figure:
      widget: diagram
      aspect: 5 / 2.4
      params:
        choice_label: 'The feedback is'
        choices:
          - label: Negative
            nodes:
              - { id: r, text: "r", x: 0, y: 0, shape: text }
              - { id: sum, text: "", x: 1, y: 0, shape: circle }
              - { id: g, text: "system", x: 2.8, y: 0 }
              - { id: y, text: "y", x: 5, y: 0, shape: text }
              - { id: h, text: "sensor", x: 2.8, y: 1.1 }
            edges:
              - { from: r, to: sum, head: "+" }
              - { from: sum, to: g, text: "u = r − yₘ" }
              - { from: g, to: y }
              - { from: g, to: h, via: [[4.2, 0], [4.2, 1.1]] }
              - { from: h, to: sum, via: [[1, 1.1]], text: "yₘ", head: "−" }
          - label: Positive
            nodes:
              - { id: r, text: "r", x: 0, y: 0, shape: text }
              - { id: sum, text: "", x: 1, y: 0, shape: circle }
              - { id: g, text: "system", x: 2.8, y: 0 }
              - { id: y, text: "y", x: 5, y: 0, shape: text }
              - { id: h, text: "sensor", x: 2.8, y: 1.1 }
            edges:
              - { from: r, to: sum, head: "+" }
              - { from: sum, to: g, text: "u = r + yₘ" }
              - { from: g, to: y }
              - { from: g, to: h, via: [[4.2, 0], [4.2, 1.1]] }
              - { from: h, to: sum, via: [[1, 1.1]], text: "yₘ", head: "+" }
      alt: "A feedback loop of a system and a sensor, with the sign of the feedback that the reader chooses. The sensor measures the output y of the system and gives the measurement y_m, which is subtracted from the reference r (negative feedback) or added to it (positive feedback) to give the input u of the system."
properties:
  - |-
    If the system and the sensor are linear and [time-invariant](/dictionary/definitions/time-invariant), with [transfer functions](/dictionary/definitions/transfer-function) $G(s)$ and $H(s)$, then the transfer function of the negative feedback loop from $r$ to $y$ is

    $$\frac{G(s)}{1 + G(s) H(s)}.$$
  - |-
    The [closed-loop](/dictionary/definitions/closed-loop) [poles](/dictionary/definitions/pole) of a negative feedback loop are the roots of the [characteristic equation](/dictionary/definitions/characteristic-equation)

    $$1 + G(s) H(s) = 0.$$
---
### Positive Feedback

In a _positive feedback_ loop, the measurement is added to the reference instead, so that $u = r + y_m$, and the [transfer function](/dictionary/definitions/transfer-function) from $r$ to $y$ is $G/(1 - G H)$.

### Opposing Changes

Outside of block diagrams, negative feedback means feedback that opposes a change: when the output rises, the feedback lowers the input, which lowers the output.
In a block diagram, the minus sign at the summing junction opposes slow changes if $G(0) H(0) > 0$.
If $G(0) H(0) < 0$, then the loop reinforces slow changes, even with the minus sign.

### Why Negative Feedback

If the [loop gain](/dictionary/definitions/loop-transfer-function) $\abs{G(i \omega) H(i \omega)}$ is large, then the transfer function of the loop is close to $1/H(i \omega)$, so it depends little on the system $G$.
This is why negative feedback reduces the effect of [disturbances](/dictionary/definitions/disturbance) and of errors in the [model](/dictionary/definitions/model-control-system) of the system, at the frequencies where the loop gain is large.
