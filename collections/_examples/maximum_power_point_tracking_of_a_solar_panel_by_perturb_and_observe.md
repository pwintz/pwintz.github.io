---
published: false
title: 'Maximum power point tracking of a solar panel by perturb and observe'
level: undergraduate
detail: >-
  A controller repeatedly nudges the [voltage](/dictionary/definitions/voltage) at which a solar panel is operated up or down, measures the power that the panel then delivers, and keeps nudging in the direction that increased the power.
is: [
  optimization_problem,
  extremum_seeking_control
]
is_not: [
  gradient_descent,
  optimal_control,
  tracking
]
why:
  optimization_problem: >-
    Maximum power point tracking of a solar panel solves an optimization problem: maximize the panel's power over the operating voltage.
  extremum_seeking_control: >-
    Maximum power point tracking of a solar panel by perturb and observe is extremum seeking control, because the controller does not know how the power depends on the voltage, which changes with the sunlight and the temperature; it perturbs the voltage, measures the power, and moves toward the voltage that maximizes the power.
  gradient_descent: >-
    Maximum power point tracking of a solar panel by perturb and observe is not gradient descent, because the controller has no formula for the gradient of the power; it nudges the voltage and compares the measured power before and after.
  optimal_control: >-
    Maximum power point tracking of a solar panel by perturb and observe is not optimal control, because the controller has no model of the panel and doesn't compute an input over time from one; it searches for one constant voltage by measuring the power.
  tracking: >-
    Maximum power point tracking of a solar panel is not tracking in the sense of control theory, despite its name, because no reference is given to the controller; the controller searches for the unknown voltage that maximizes the power.
---
