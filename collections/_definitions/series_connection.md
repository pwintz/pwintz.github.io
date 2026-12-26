---
published: false
title: Series Connection
term: series connection
applies_to: systems with inputs and outputs
synonyms: [cascade connection]
levels:
  undergraduate:
    context: block diagrams
    text: |-
      Consider two systems: the first with input $u_1$ and output $y_1$, and the second with input $u_2$ and output $y_2$.
      In the _series connection_ of the two systems, the output of the first system is the input of the second system:

      $$u_2 = y_1.$$

      The series connection is the system with input $u_1$ and output $y_2$.
    figure:
      widget: diagram
      aspect: 5 / 2
      params:
        choice_label: 'The systems are'
        choices:
          - label: In series
            nodes:
              - { id: u, text: "u₁", x: 0, y: 0, shape: text }
              - { id: g1, text: "first system", x: 1.6, y: 0 }
              - { id: g2, text: "second system", x: 4.6, y: 0 }
              - { id: y, text: "y₂", x: 6.3, y: 0, shape: text }
            edges:
              - { from: u, to: g1 }
              - { from: g1, to: g2, text: "y₁ = u₂" }
              - { from: g2, to: y }
          - label: Not in series (in parallel)
            nodes:
              - { id: u, text: "u", x: 0, y: 0.7, shape: text }
              - { id: split, text: "", x: 1.5, y: 0.7, shape: dot }
              - { id: g1, text: "first system", x: 3.1, y: 0 }
              - { id: g2, text: "second system", x: 3.1, y: 1.4 }
              - { id: sum, text: "", x: 4.7, y: 0.7, shape: circle }
              - { id: y, text: "y", x: 6.3, y: 0.7, shape: text }
            edges:
              - { from: u, to: split, text: "u₁ = u₂ = u" }
              - { from: split, to: g1, via: [[1.5, 0]] }
              - { from: split, to: g2, via: [[1.5, 1.4]] }
              - { from: g1, to: sum, via: [[4.7, 0]], text: "y₁", head: "+" }
              - { from: g2, to: sum, via: [[4.7, 1.4]], text: "y₂", head: "+" }
              - { from: sum, to: y, text: "y = y₁ + y₂" }
      alt: "Two systems, connected in one of two ways that the reader chooses. In series: the input u1 enters the first system, whose output y1 is the input u2 of the second system, whose output y2 is the output of the series connection. Not in series: the same input u enters both systems, and their outputs y1 and y2 are added to give the output y, which is a parallel connection."
properties:
  - |-
    If the two systems are linear and [time-invariant](/dictionary/definitions/time-invariant), with [transfer functions](/dictionary/definitions/transfer-function) $G_1(s)$ and $G_2(s)$, then the transfer function of the series connection is the product

    $$G(s) = G_2(s) G_1(s).$$
  - |-
    The [Bode plot](/dictionary/definitions/bode-plot) of a series connection is the sum of the Bode plots of the two systems: their magnitudes in decibels add, and so do their phases.
  - |-
    The [poles](/dictionary/definitions/pole) of the transfer function of a series connection are among the poles of $G_1$ and $G_2$.
---
### The Order of the Systems

For systems with one input and one output, $G_2 G_1 = G_1 G_2$, so the order of the two systems does not change the [transfer function](/dictionary/definitions/transfer-function) of the series connection.
For systems with several inputs and outputs, $G_1$ and $G_2$ are matrices, and $G_2 G_1$ usually differs from $G_1 G_2$.

### Canceled Poles

A zero of one system can cancel a [pole](/dictionary/definitions/pole) of the other in the product $G_2 G_1$.
The canceled pole is still an [eigenvalue](/dictionary/definitions/eigenvalue) of the state matrix of the series connection's [state-space model](/dictionary/definitions/state-space-representation), which is then not a [minimal realization](/dictionary/definitions/minimal-realization).
If the canceled pole has a nonnegative real part, then the series connection is not [internally stable](/dictionary/definitions/internally-stable).

### Loading

Two physical systems connected in series have the [transfer function](/dictionary/definitions/transfer-function) $G_2 G_1$ only if connecting the second system does not change the output of the first.
For example, two RC [low-pass filters](/dictionary/definitions/low-pass-filter) wired directly one after the other have a different transfer function than the product of their transfer functions, because the second filter draws [current](/dictionary/definitions/electric-current) from the first.
A buffer between the two filters, such as an operational amplifier wired as a voltage follower, removes this _loading_.

### Series Circuits

The components of an electric circuit are connected _in series_ if the same [current](/dictionary/definitions/electric-current) flows through each of them.
In a series circuit, the [voltages](/dictionary/definitions/voltage) across the components add, and so do their [impedances](/dictionary/definitions/impedance), whereas in a series connection of systems, the transfer functions multiply.
