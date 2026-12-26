---
published: false
title: Gradient Descent vs. Extremum Seeking Control
kind: siblings
areas: [control, analysis]
summary: >
  Gradient descent and extremum seeking control both move a variable, step by step or continuously, in the direction that improves a function, until the variable reaches an [extremum](/dictionary/definitions/extremum) of the function.
  [Gradient descent](/dictionary/definitions/gradient-descent) is an algorithm: it evaluates the [gradient](/dictionary/definitions/gradient) $\nabla f$ of a known function $f$, from a formula, at points that it chooses, and steps against the gradient to find a [minimizer](/dictionary/definitions/minimizer).
  [Extremum seeking control](/dictionary/definitions/extremum-seeking-control) is a feedback controller on a running system: the map $y = J(\theta)$ from its input to its output is unknown, so the controller estimates the gradient from measurements, by perturbing the input with a small sinusoid and observing the output, and climbs the estimated gradient to find a maximizer.
terms:
  - gradient_descent
  - extremum_seeking_control
examples:
  - example: training_a_neural_network_by_gradient_descent
  - example: maximum_power_point_tracking_of_a_solar_panel_by_perturb_and_observe
see_also:
  - optimization_problem_vs_extremum_seeking_control
  - optimal_control_vs_extremum_seeking_control
---
## Notes

### Extremum Seeking as Gradient Ascent on Average

- When the sinusoid's [amplitude](/dictionary/definitions/amplitude) $a$ is small and the estimate $\hat{\theta}$ changes slowly, the classic extremum seeking controller moves $\hat{\theta}$, on average, by the gradient flow of $J$ (for ascent), scaled by its gain $k$:

  $$\dot{\hat{\theta}} \approx \frac{k a}{2} \nabla J(\hat{\theta}).$$

  So, like [gradient descent](/dictionary/definitions/gradient-descent), [extremum seeking control](/dictionary/definitions/extremum-seeking-control) converges to a local extremum near its start, which need not be a [global extremum](/dictionary/definitions/extremum).

### What Each Needs

- Gradient descent needs the gradient at each point that it visits, from a formula or by automatic differentiation.
  It can jump between distant points, since evaluating $f$ at a new point takes no time.
- Extremum seeking control needs only the measured output, but the output takes time to respond to a change of the input, so the controller must change the input slowly compared with the system's transients, and the input can only move continuously.

### Where Each Ends

- With exact [gradients](/dictionary/definitions/gradient) and a small enough step size, gradient descent can converge exactly to a critical point.
- Extremum seeking control converges only to a [neighborhood](/dictionary/definitions/neighborhood) of a maximizer: the sinusoid keeps the input oscillating about $\hat{\theta}$, and noise in the measurements disturbs the estimated gradient.
  In exchange, extremum seeking control follows a maximizer that moves as the system changes, such as the [voltage](/dictionary/definitions/voltage) of greatest power of a solar panel as the sunlight changes.

### Methods in Between

- Derivative-free optimization methods, such as finite differences and simultaneous perturbation stochastic approximation, estimate the gradient from values of the function, as extremum seeking control does, but in an algorithm that chooses where to evaluate the function rather than on a running system.
