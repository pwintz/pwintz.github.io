---
published: false
title: Extremum vs. Optimum
kind: siblings
areas: [analysis]
summary: >
  "Extremum" and "optimum" both name a largest or smallest value.
  An [extremum](/dictionary/definitions/extremum) belongs to a function: a value that is largest or smallest among all of the function's values (a global extremum), or among its values at nearby inputs (a local extremum).
  An [optimum](/dictionary/definitions/optimum) belongs to an [optimization problem](/dictionary/definitions/optimization-problem): the best value of the objective function among the feasible points, where "best" means smallest for a minimization problem and largest for a maximization problem.
figure:
  widget: function-plot
  params:
    x: [-2.4, 2.4]
    y: [-7.5, 3.5]
    curves:
      - { f: "x^4 - 4 x^2 + x", label: f }
    points:
      - { at: [-1.473, -5.444], color: 1, label: '\text{optimum and extremum}' }
      - { at: [0.126, 0.063], color: 1, label: '\text{extremum}' }
      - { at: [1.347, -2.619], color: 1, label: '\text{extremum}' }
  caption: |-
    The graph of $f(x) = x^4 - 4x^2 + x$ (blue), with its three extrema (orange), one of which is the optimum of the problem of minimizing $f$ over $\reals$.
  alt: "The graph of f(x) = x^4 − 4x^2 + x with its three extrema: a global minimum near x = −1.47, which is also the optimum of minimizing f, a local maximum near x = 0.13, and a local minimum near x = 1.35."
terms:
  - extremum
  - optimum
examples:
  - example: the_value_minus_5_44_of_f_x_eq_x_4_minus_4_x_2_plus_x_at_x_eq_minus_1_47
  - example: the_value_minus_2_62_of_f_x_eq_x_4_minus_4_x_2_plus_x_at_x_eq_1_35
    why: >-
      The local minimum $f(1.35) \approx -2.62$ is an extremum, because extrema can be local, but it is not the optimum, because an optimum is the best value over the whole feasible set.
  - example: the_value_0_06_of_f_x_eq_x_4_minus_4_x_2_plus_x_at_x_eq_0_13
  - example: the_value_4_of_f_x_y_eq_x_y_at_2_2_for_maximizing_f_subject_to_x_plus_y_eq_4
    why: >-
      A constraint can make a value optimal that is not an extremum of the objective function on its whole domain: the value $4$ of $x y$ at $(2, 2)$ is the best on the line $x + y = 4$, but $(2, 2)$ is a saddle point of $x y$ on $\reals^2$.
  - example: the_value_2_of_f_x_eq_x_minus_3_squared_plus_1_at_x_eq_2_for_minimizing_f_over_0_2
  - example: the_infimum_0_of_e_x_on_reals
see_also:
  - types_of_extremal
  - types_of_extreme_values
  - optimization_problem_vs_extremum_seeking_control
---
## Notes

- Every [optimum](/dictionary/definitions/optimum) of the problem of minimizing or maximizing $f$ over its whole domain is a [global extremum](/dictionary/definitions/extremum) of $f$, but a local extremum is an optimum only if it is also global.
- An optimum need not be an extremum of the objective function, because the constraints can cut off the points where the function is better.
  When the feasible set is smaller than the domain of $f$, the optimum can be taken at the edge of the feasible set, where $f$ is still decreasing (for a minimization problem).
  Such an optimum is an extremum of $f$ restricted to the feasible set, but not of $f$ on its whole domain.
  For example, see [the value $2$ of $f(x) = (x - 3)^2 + 1$ at $x = 2$, for minimizing $f$ over $[0, 2]$](/dictionary/examples/the-value-2-of-f-x-eq-x-minus-3-squared-plus-1-at-x-eq-2-for-minimizing-f-over-0-2).
- Both words can name the value or the point where the value is taken.
  The points are better called _extremizers_ (maximizers and [minimizers](/dictionary/definitions/minimizer)) and _optimal solutions_.
- "Optimum" depends on the direction of the problem: the global maximum of $f$ is the optimum of maximizing $f$, not of minimizing $f$.
  "Extremum" covers maxima and minima alike.
