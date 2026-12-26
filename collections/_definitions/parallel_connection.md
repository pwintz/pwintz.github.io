---
published: false
title: Parallel Connection
term: parallel connection
applies_to: systems with inputs and outputs
levels:
  undergraduate:
    context: block diagrams
    text: |-
      Consider two systems: the first with input $u_1$ and output $y_1$, and the second with input $u_2$ and output $y_2$.
      In the _parallel connection_ of the two systems, both systems receive the same input $u$, and the output $y$ is the sum of their outputs:

      $$u_1 = u_2 = u, \quad y = y_1 + y_2.$$

      The parallel connection is the system with input $u$ and output $y$.
    figure:
      widget: diagram
      aspect: 5 / 2
      params:
        choice_label: 'The systems are'
        choices:
          - label: In parallel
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
          - label: Not in parallel (in series)
            nodes:
              - { id: u, text: "u₁", x: 0, y: 0, shape: text }
              - { id: g1, text: "first system", x: 1.6, y: 0 }
              - { id: g2, text: "second system", x: 4.6, y: 0 }
              - { id: y, text: "y₂", x: 6.3, y: 0, shape: text }
            edges:
              - { from: u, to: g1 }
              - { from: g1, to: g2, text: "y₁ = u₂" }
              - { from: g2, to: y }
      alt: "Two systems, connected in one of two ways that the reader chooses. In parallel: the same input u enters both systems, and their outputs y1 and y2 are added to give the output y of the parallel connection. Not in parallel: the output y1 of the first system is the input u2 of the second system, which is a series connection."
properties:
  - |-
    If the two systems are linear and [time-invariant](/dictionary/definitions/time-invariant), with [transfer functions](/dictionary/definitions/transfer-function) $G_1(s)$ and $G_2(s)$, then the transfer function of the parallel connection is the sum

    $$G(s) = G_1(s) + G_2(s).$$
  - |-
    The [poles](/dictionary/definitions/pole) of the transfer function of a parallel connection are among the poles of $G_1$ and $G_2$.
---
### Signs at the Summing Junction

In some block diagrams, the output of one of the two systems is subtracted instead of added, so that $y = y_1 - y_2$ and the [transfer function](/dictionary/definitions/transfer-function) is $G_1 - G_2$.
A minus sign beside the arrow at the summing junction marks the subtracted signal.

### Parallel Circuits

The components of an electric circuit are connected _in parallel_ if the same [voltage](/dictionary/definitions/voltage) is across each of them.
In a parallel circuit, the [currents](/dictionary/definitions/electric-current) through the components add, and so do their [admittances](/dictionary/definitions/admittance), which are the reciprocals of their [impedances](/dictionary/definitions/impedance), whereas in a parallel connection of systems, the [transfer functions](/dictionary/definitions/transfer-function) add.
