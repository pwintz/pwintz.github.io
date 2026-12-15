---
published: false
title: Optimal Control vs. Extremum Seeking Control
kind: siblings
areas: [control]
summary: >
  Optimal control and extremum seeking control both choose the input to a system to make a measure of the system's performance as good as possible.
  In [optimal control](/dictionary/definitions/optimal-control), the system's equations of motion and the cost are known, and the unknown is the input as a function of time, $\vect{u}(t)$ for $0 \leq t \leq T$, which is computed from the equations, often before the system runs.
  [Extremum seeking control](/dictionary/definitions/extremum-seeking-control) uses no equations of the system: the unknown is a constant input $\vect{\theta}$ that maximizes the [steady-state](/dictionary/definitions/steady-state) output $y = J(\vect{\theta})$, where $J$ is unknown, and the controller finds $\vect{\theta}$ while the system runs, from measurements of $y$ alone.
terms:
  - optimal_control
  - extremum_seeking_control
examples:
  - example: moving_a_cart_from_rest_to_rest_in_minimum_time_with_bounded_acceleration
    why: >-
      Moving a cart from rest to rest in minimum time is optimal control, not extremum seeking control, because the equation of motion $\ddot{x} = u$ is known, and the answer is an input that changes over time ($u = 1$ and then $u = -1$), worked out from the equation before the cart moves.
  - example: minimizing_integral_of_x_sq_plus_u_sq_for_xdot_eq_x_plus_u
  - example: maximum_power_point_tracking_of_a_solar_panel_by_perturb_and_observe
see_also:
  - optimization_problem_vs_extremum_seeking_control
  - calculus_of_variations_vs_optimal_control
---
## Notes

### What Is Chosen

- In [optimal control](/dictionary/definitions/optimal-control), the unknown is a function of time, so an optimal control problem is an [optimization problem](/dictionary/definitions/optimization-problem) in infinitely many dimensions.
  The cost depends on the whole [trajectory](/dictionary/definitions/trajectory) of the state, through an integral over time and a cost at the final time.
- In [extremum seeking control](/dictionary/definitions/extremum-seeking-control), the unknown is a parameter $\vect{\theta}$ in $\reals^n$, and the cost depends only on the output $J(\vect{\theta})$ after the system settles.
  The dynamics of the system matter only because the controller must change $\vect{\theta}$ slowly enough for the output to settle.

### What Is Known

- Optimal control needs a model of the system, $\dot{\vect{x}} = f(\vect{x}, \vect{u})$, and the cost.
  For example, the linear-quadratic regulator computes the optimal feedback $\vect{u} = -K \vect{x}$ from the matrices of a linear model.
- Extremum seeking control needs only measurements of the output, so it keeps working when the map $J$ is unknown or changes over time, such as the power of a solar panel as the sunlight changes.

### What Comes Out

- Optimal control gives an optimal input or an optimal feedback law, which is optimal only for the model.
- Extremum seeking control converges to a [neighborhood](/dictionary/definitions/neighborhood) of a local maximizer of $J$, about which $\vect{\theta}$ keeps oscillating because of the dither.

### Combining the Two

- Model predictive control solves an optimal control problem again at each sampling time while the system runs, but it still needs a model.
- Extremum seeking control can tune the parameters of a controller, such as its gains, to optimize a measured performance when the model is too uncertain for optimal control.
