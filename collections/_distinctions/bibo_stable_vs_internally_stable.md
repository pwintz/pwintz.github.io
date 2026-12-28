---
published: false
title: BIBO Stable vs. Internally Stable
kind: hierarchy
areas: [control, dynamics]
summary: >
  BIBO stability and internal stability are two ways to say that a linear system or a feedback loop is stable.
  A system is [BIBO stable](/dictionary/definitions/bibo-stable) if every [bounded](/dictionary/definitions/bounded) input gives a bounded output, so it depends only on the [transfer function](/dictionary/definitions/transfer-function) from one input to one output.
  A system is [internally stable](/dictionary/definitions/internally-stable) if every signal inside it stays bounded: in a [state-space model](/dictionary/definitions/state-space-representation), the state decays from every initial state, and in a feedback loop, the transfer function from each [external input](/dictionary/definitions/exogenous-input) to each signal in the loop is BIBO stable.
  An unstable part of a system that the chosen input cannot reach, or that the chosen output cannot see, does not affect BIBO stability, but it breaks internal stability.
relation:
  - context: 'For every input and output of the system:'
    relation: 'internally stable ⇒ BIBO stable'
terms:
  - bibo_stable
  - internally_stable
figure:
  widget: diagram
  aspect: 5 / 2
  params:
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
      - { from: c, to: sum2, head: "+" }
      - { from: d, to: sum2, head: "+" }
      - { from: sum2, to: p }
      - { from: p, to: y }
      - { from: p, to: sum1, via: [[5.4, 0], [5.4, 1], [1, 1]], head: "−" }
  alt: "A unity-feedback loop: the reference r minus the output y enters the controller C(s); a disturbance d is added to the controller's output; the sum enters the plant P(s), whose output is y."
examples_note: >-
  For a feedback loop, the BIBO stability is that of the transfer function from the reference $r$ to the output $y$.
examples:
  - example: xdot_eq_minus_x_plus_d_y_eq_x
  - example: xdot_eq_x_y_eq_d
  - example: xdot_eq_d_y_eq_x_an_integrator
  - example: the_controller_c_s_eq_2_for_the_plant_p_s_eq_1_over_s_minus_1
  - example: the_controller_c_s_eq_s_minus_1_over_s_plus_1_for_the_plant_p_s_eq_1_over_s_minus_1
see_also:
  - types_of_input_output_stability
---
## Cancelling an unstable pole

A [controller](/dictionary/definitions/controller) that cancels an unstable pole of the plant with a zero removes the pole from the transfer function from $r$ to $y$, so that transfer function can be BIBO stable.
The pole stays in the transfer function from the [disturbance](/dictionary/definitions/disturbance) $d$ to $y$, so the loop is not internally stable, and a small disturbance makes the output grow without bound.
See [this example](/dictionary/examples/the-controller-c-s-eq-s-minus-1-over-s-plus-1-for-the-plant-p-s-eq-1-over-s-minus-1).

## Checking internal stability

For a feedback loop of a plant $P$ and a controller $C$, checking the four [transfer functions](/dictionary/definitions/transfer-function)

$$\frac{1}{1 + P C}, \quad \frac{P}{1 + P C}, \quad \frac{C}{1 + P C}, \quad \frac{P C}{1 + P C}$$

is enough.
For a [state-space model](/dictionary/definitions/state-space-representation) that is [controllable](/dictionary/definitions/controllable) and [observable](/dictionary/definitions/observable), [internal stability](/dictionary/definitions/internally-stable) and [BIBO stability](/dictionary/definitions/bibo-stable) are equivalent.
