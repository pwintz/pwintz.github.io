---
published: false
title: Input–Output Linearizable vs. Feedback Linearizable vs. Dynamic Feedback Linearizable
kind: siblings
areas: [control]
summary: >
  These three kinds of linearizability ask whether a feedback law can make a nonlinear control system behave like a linear one, and they differ in what must become linear and what the feedback may use.
  An [input–output linearizable](/dictionary/definitions/input-output-linearizable) system has a [static feedback](/dictionary/definitions/static-feedback) that makes the response of one chosen output linear, $y^{(r)} = v$, while the rest of the state, the [zero dynamics](/dictionary/definitions/zero-dynamics), may stay nonlinear.
  A [feedback linearizable](/dictionary/definitions/feedback-linearizable) system (also called full-state or static feedback linearizable) has a static feedback and a change of coordinates that make the whole state a [controllable](/dictionary/definitions/controllable) linear system.
  A [dynamic feedback linearizable](/dictionary/definitions/dynamic-feedback-linearizable) system needs a feedback with its own states, such as integrators added at the inputs, to become a controllable linear system.
relation:
  - context: 'For every system:'
    relation: 'feedback linearizable ⇒ dynamic feedback linearizable'
  - context: 'For a system with one input:'
    relation: 'feedback linearizable ⇔ input–output linearizable with an output whose relative degree is the number of states'
terms:
  - input_output_linearizable
  - feedback_linearizable
  - dynamic_feedback_linearizable
examples:
  - example: dot_x_1_eq_x_2_dot_x_2_eq_minus_sin_x_1_plus_u_y_eq_x_1
  - example: dot_x_1_eq_u_dot_x_2_eq_x_1_squared_y_eq_x_1
  - example: the_unicycle_with_the_speed_v_and_the_turning_rate_omega_as_inputs
see_also:
  - types_of_system_linearity
---
## Choosing the output

[Input–output linearizability](/dictionary/definitions/input-output-linearizable) depends on the output, and [feedback linearizability](/dictionary/definitions/feedback-linearizable) does not.
A single-input system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$ with $n$ states is feedback linearizable exactly when some output has [relative degree](/dictionary/definitions/relative-degree) $n$, so that [input–output linearization](/dictionary/definitions/input-output-linearization) with that output linearizes the whole state.
Such an output is called a _flat output_ or a _linearizing output_.

## One input and several inputs

For a system with one input, [dynamic feedback linearizability](/dictionary/definitions/dynamic-feedback-linearizable) is no more general than feedback linearizability by [static feedback](/dictionary/definitions/static-feedback).
With two or more inputs, it is more general: the unicycle is dynamic feedback linearizable but not feedback linearizable by static feedback.
See [this example](/dictionary/examples/the-unicycle-with-the-speed-v-and-the-turning-rate-omega-as-inputs).
