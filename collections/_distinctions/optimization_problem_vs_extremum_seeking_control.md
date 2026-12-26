---
published: false
title: Optimization Problem vs. Extremum Seeking Control
kind: siblings
areas: [control, analysis]
summary: >
  Making a quantity as small or as large as possible is the goal of both an optimization problem and extremum seeking control.
  An [optimization problem](/dictionary/definitions/optimization-problem) is a mathematical problem: find a point of a feasible set at which an objective function is smallest (or largest), where the objective function can be evaluated, often from a formula, and the problem is solved by analysis or by computation.
  [Extremum seeking control](/dictionary/definitions/extremum-seeking-control) is a feedback method that solves such a problem while a system runs, when the objective function is unknown and can only be measured: the controller perturbs the system's input, measures the output, and moves the input toward a maximizer (or [minimizer](/dictionary/definitions/minimizer)).
terms:
  - optimization_problem
  - extremum_seeking_control
examples:
  - example: minimizing_f_x_eq_x_minus_2_squared_plus_1_by_solving_f_prime_eq_0
  - example: training_a_neural_network_by_gradient_descent
  - example: maximum_power_point_tracking_of_a_solar_panel_by_perturb_and_observe
    why: >-
      Maximum power point tracking of a solar panel by perturb and observe both poses an optimization problem (maximize the power over the [voltage](/dictionary/definitions/voltage)) and solves it by extremum seeking control, because the dependence of the power on the voltage is unknown and changes with the sunlight.
  - example: cruise_control_holding_100_km_h_on_hilly_roads
see_also:
  - extremum_vs_optimum
  - tracking_vs_source_seeking
  - types_of_extremal
---
## Notes

- [Extremum seeking control](/dictionary/definitions/extremum-seeking-control) behaves, on average, like [gradient](/dictionary/definitions/gradient) ascent on the unknown objective function, with the gradient estimated from the response of the measured output to the dither.
  So, like gradient methods in optimization, extremum seeking control finds a [local extremum](/dictionary/definitions/extremum) near its starting point, not necessarily the global one.
- The two terms differ in what is known: an optimization method evaluates a known function at points that it chooses, while an extremum seeking controller can only apply inputs to a physical system, wait, and measure the output.
- A feedback controller that holds an output at a given value, such as a thermostat, is not extremum seeking control: its target is known, while an extremum seeking controller searches for a target that is unknown.
  For example, see [a thermostat](/dictionary/examples/a-thermostat).
