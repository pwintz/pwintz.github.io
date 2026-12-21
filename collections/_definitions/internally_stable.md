---
published: false
title: Internally Stable
term: internally stable
applies_to: feedback interconnections and linear systems
synonyms: [internal stability]
levels:
  undergraduate:
    context: feedback loops
    # TODO: Claude: review
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) loop of a plant with transfer function $P(s)$ and a [controller](/dictionary/definitions/controller) with transfer function $C(s)$, an external input added at the input of each block, and an output measured at each block.
      The loop is _internally stable_ if each of the [transfer functions](/dictionary/definitions/transfer-function) from the [external inputs](/dictionary/definitions/exogenous-input) to the signals in the loop is [BIBO stable](/dictionary/definitions/bibo-stable).
    figure:
      widget: diagram
      aspect: 4 / 3
      params:
        choice_label: 'The loop is'
        nodes:
          - { id: r, text: r, x: 0, y: 0, shape: text }
          - { id: sum1, text: "", x: 1, y: 0, shape: circle }
          - { id: c, text: "C(s)", x: 2.2, y: 0 }
          - { id: d, text: d, x: 3.4, y: -1, shape: text }
          - { id: sum2, text: "", x: 3.4, y: 0, shape: circle }
          - { id: p, text: "P(s)", x: 4.6, y: 0 }
          - { id: y, text: y, x: 6, y: 0, shape: text }
        edges:
          - { from: r, to: sum1, head: "+" }
          - { from: sum1, to: c }
          - { from: c, to: sum2, text: u, head: "+" }
          - { from: d, to: sum2, head: "+" }
          - { from: sum2, to: p }
          - { from: p, to: y }
          - { from: p, to: sum1, via: [[5.4, 0], [5.4, 1], [1, 1]], head: "−" }
        choices:
          - label: Internally stable
            calc:
              - 'P(s) = 1/(s - 1), \quad C(s) = 2'
              - 'r \to y{:} \quad PC/(1 + PC) = 2/(s + 1)'
              - 'd \to y{:} \quad P/(1 + PC) = 1/(s + 1)'
              - 'r \to u{:} \quad C/(1 + PC) = 2 (s - 1)/(s + 1)'
              - 'd \to u{:} \quad -PC/(1 + PC) = -2/(s + 1)'
              - '\text{Each has its poles in the left half-plane.}'
          - label: Not internally stable
            calc:
              - 'P(s) = 1/(s - 1), \quad C(s) = (s - 1)/(s + 1)'
              - 'r \to y{:} \quad PC/(1 + PC) = 1/(s + 2)'
              - 'd \to y{:} \quad P/(1 + PC) = (s + 1)/\bigl((s - 1)(s + 2)\bigr)'
              - 'r \to u{:} \quad C/(1 + PC) = (s - 1)/(s + 2)'
              - 'd \to u{:} \quad -PC/(1 + PC) = -1/(s + 2)'
              - '\text{The pole } s = 1 \text{ of } d \to y \text{ is not BIBO stable.}'
      alt: "A feedback loop of a controller C(s) and a plant P(s) = 1/(s − 1) with an external input at each block: the reference r is added at the input of the controller, which receives r minus the output y, and the disturbance d is added to the controller's output u at the input of the plant, whose output is y. A box works out the transfer functions from r and d to y and u for the controller the reader chooses. With C(s) = 2, each of the four has its only pole at −1, so the loop is internally stable. With C(s) = (s − 1)/(s + 1), which cancels the plant's unstable pole, the transfer function from r to y is 1/(s + 2), but the one from d to y has the pole 1 and is not BIBO stable, so the loop is not internally stable."
  graduate:
    context: state-space models
    text: |-
      Consider a [linear](/dictionary/definitions/linear-system), [time-invariant](/dictionary/definitions/time-invariant) system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$, $\vect{y} = C \vect{x} + D \vect{u}$.
      The system is _internally stable_ if the [unforced](/dictionary/definitions/unforced) system $\dot{\vect{x}} = A \vect{x}$ is [asymptotically stable](/dictionary/definitions/asymptotically-stable), which means that every [eigenvalue](/dictionary/definitions/eigenvalue) of $A$ has a negative real part.
properties:
  - |-
    Every internally stable system is [BIBO stable](/dictionary/definitions/bibo-stable).
  - |-
    A [minimal realization](/dictionary/definitions/minimal-realization) is internally stable if and only if it is [BIBO stable](/dictionary/definitions/bibo-stable).
  - |-
    The loop of $P$ and $C$ is internally stable if and only if the four [transfer functions](/dictionary/definitions/transfer-function)

    $$\frac{1}{1 + P C}, \quad \frac{P}{1 + P C}, \quad \frac{C}{1 + P C}, \quad \frac{P C}{1 + P C}$$

    are [BIBO stable](/dictionary/definitions/bibo-stable).
  - |-
    A loop is not internally stable if the [controller](/dictionary/definitions/controller) cancels a [pole](/dictionary/definitions/pole) of the plant in the closed right half-plane with a zero.
---
### Why internal stability

[BIBO stability](/dictionary/definitions/bibo-stable) of one transfer function, such as the transfer function from the reference to the output, can hide an unstable signal elsewhere in the loop.
When a [controller](/dictionary/definitions/controller) cancels an unstable pole of the plant with a zero, the cancelled pole disappears from the reference-to-output transfer function but remains in the transfer function from a [disturbance](/dictionary/definitions/disturbance) to the output, and the slightest disturbance or mismatch in the cancellation makes signals grow without bound.
See [this example](/dictionary/examples/the-controller-c-s-eq-s-minus-1-over-s-plus-1-for-the-plant-p-s-eq-1-over-s-minus-1).

### The two levels

For a loop whose plant and controller are given by minimal [state-space realizations](/dictionary/definitions/state-space-realization), the two levels agree: the loop is internally stable in the sense of the [transfer functions](/dictionary/definitions/transfer-function) if and only if the [state-space model](/dictionary/definitions/state-space-representation) of the whole loop is internally stable in the sense of its matrix $A$.
