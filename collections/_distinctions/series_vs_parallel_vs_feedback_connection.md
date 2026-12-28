---
published: false
title: Series vs. Parallel vs. Feedback Connection
kind: siblings
areas: [control]
summary: >
  Series, parallel, and feedback connections are the three ways that block diagrams join two systems into one system, with [transfer functions](/dictionary/definitions/transfer-function) $G_1$ and $G_2$ for linear, [time-invariant](/dictionary/definitions/time-invariant) systems.
  In a [series connection](/dictionary/definitions/series-connection), the output of the first system is the input of the second, so the transfer functions multiply.
  In a [parallel connection](/dictionary/definitions/parallel-connection), both systems receive the same input and their outputs add, so the transfer functions add.
  In a [feedback connection](/dictionary/definitions/feedback-connection), the output of the second system is also subtracted from the input of the first, so the transfer function is $G_1/(1 + G_1 G_2)$.
relation:
  - relation: '$G_{\text{series}} = G_2 G_1$'
  - relation: '$G_{\text{parallel}} = G_1 + G_2$'
  - relation: '$G_{\text{feedback}} = \dfrac{G_1}{1 + G_1 G_2}$'
figure:
  widget: diagram
  aspect: 5 / 2.9
  params:
    choice_label: 'The connection is'
    calc_corner: bottom-left
    choices:
      - label: Series
        nodes:
          - { id: u, text: "u", x: 0, y: 0, shape: text }
          - { id: g1, text: "G₁", x: 1.5, y: 0 }
          - { id: g2, text: "G₂", x: 4.2, y: 0 }
          - { id: y, text: "y", x: 5.7, y: 0, shape: text }
        edges:
          - { from: u, to: g1 }
          - { from: g1, to: g2, text: "y₁ = u₂" }
          - { from: g2, to: y }
        calc:
          - 'G(s) = G_2(s) G_1(s)'
      - label: Parallel
        nodes:
          - { id: u, text: "u", x: 0, y: 0.7, shape: text }
          - { id: split, text: "", x: 1.2, y: 0.7, shape: dot }
          - { id: g1, text: "G₁", x: 2.85, y: 0 }
          - { id: g2, text: "G₂", x: 2.85, y: 1.4 }
          - { id: sum, text: "", x: 4.5, y: 0.7, shape: circle }
          - { id: y, text: "y", x: 5.7, y: 0.7, shape: text }
        edges:
          - { from: u, to: split }
          - { from: split, to: g1, via: [[1.2, 0]], text: "u₁ = u" }
          - { from: split, to: g2, via: [[1.2, 1.4]], text: "u₂ = u" }
          - { from: g1, to: sum, via: [[4.5, 0]], text: "y₁", head: "+" }
          - { from: g2, to: sum, via: [[4.5, 1.4]], text: "y₂", head: "+" }
          - { from: sum, to: y }
        calc:
          - 'G(s) = G_1(s) + G_2(s)'
      - label: Feedback
        nodes:
          - { id: r, text: "r", x: 0, y: 0, shape: text }
          - { id: sum, text: "", x: 1.1, y: 0, shape: circle }
          - { id: g1, text: "G₁", x: 2.85, y: 0 }
          - { id: y, text: "y", x: 5.7, y: 0, shape: text }
          - { id: g2, text: "G₂", x: 2.85, y: 1.4 }
        edges:
          - { from: r, to: sum, head: "+" }
          - { from: sum, to: g1, text: "u₁ = r − y₂" }
          - { from: g1, to: y }
          - { from: g1, to: g2, via: [[4.5, 0], [4.5, 1.4]], text: "u₂ = y₁" }
          - { from: g2, to: sum, via: [[1.1, 1.4]], text: "y₂", head: "−" }
        calc:
          - '\displaystyle G(s) = \frac{G_1(s)}{1 + G_1(s) G_2(s)}'
  alt: "Two systems with transfer functions G1 and G2, connected in one of three ways that the reader chooses, with the transfer function G of the connection in a box. In series, the output y1 of G1 is the input u2 of G2, and G = G2 G1. In parallel, the same input u enters both systems, their outputs y1 and y2 are added, and G = G1 + G2. In feedback, the output y1 of G1 is the input u2 of G2, the output y2 of G2 is subtracted from the external input r to give the input u1 of G1, and G = G1/(1 + G1 G2)."
terms:
  - series_connection
  - parallel_connection
  - feedback_connection
examples:
  - example: two_rc_low_pass_filters_with_a_buffer_amplifier_between_them
  - example: two_identical_rc_low_pass_filters_wired_directly_one_after_the_other
  - example: pi_control_u_eq_minus_k_p_e_minus_k_i_int_0_t_e_s
  - example: two_resistors_in_series_each_a_system_from_its_current_to_its_voltage
  - example: a_noninverting_amplifier_built_from_an_operational_amplifier
see_also:
  - open_loop_vs_closed_loop
  - impulse_response_vs_transfer_function_vs_frequency_response
---
### Reducing a Block Diagram

A block diagram built from series, parallel, and feedback connections reduces to one [transfer function](/dictionary/definitions/transfer-function) by replacing one connection at a time with its transfer function.
For example, a [controller](/dictionary/definitions/controller) $C$ and a plant $P$ in series have the transfer function $P C$, and the feedback connection of $P C$ with a sensor $H$ has the transfer function

$$\frac{P C}{1 + P C H}.$$

### Series and Parallel Circuits

The components of an electric circuit are in series if the same [current](/dictionary/definitions/electric-current) flows through each of them, and in parallel if the same [voltage](/dictionary/definitions/voltage) is across each of them.
These words do not match the connections of systems.
For example, two resistors in series, each viewed as a system from its current to its voltage, are a parallel connection of systems, because both receive the same current and their voltages add.
See [this example](/dictionary/examples/two-resistors-in-series-each-a-system-from-its-current-to-its-voltage).

### Loading

The transfer functions of a series connection multiply only if connecting the second system does not change the output of the first.
Two RC [low-pass filters](/dictionary/definitions/low-pass-filter) wired directly one after the other are not a series connection of the two filters, because the second filter draws current from the first.
See [this example](/dictionary/examples/two-identical-rc-low-pass-filters-wired-directly-one-after-the-other).
