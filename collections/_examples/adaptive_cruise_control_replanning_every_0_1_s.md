---
published: false
title: 'An adaptive cruise control that replans every $0.1$ s'
level: high-school
description: >-
  Every $0.1$ s, the cruise control plans the car's acceleration for the next $5$ s and applies the first $0.1$ s of the plan.
  Each plan uses a model of the car's motion to keep the speed close to the driver's set speed with smooth changes of acceleration, while keeping a gap of at least $2$ s to the car ahead and an acceleration between $-3$ m/s$^2$ and $2$ m/s$^2$.
is: [model_predictive_control]
is_not: [linear_quadratic_regulator]
why:
  model_predictive_control: >-
    An adaptive cruise control that replans the next $5$ s of acceleration every $0.1$ s is model predictive control: it uses a model to predict the car's motion over a $5$ s horizon, chooses the best plan that respects the limits on the gap and the acceleration, applies only the beginning of the plan, and then plans again from new measurements.
  linear_quadratic_regulator: >-
    An adaptive cruise control that replans the next $5$ s of acceleration every $0.1$ s is not a linear–quadratic regulator, because the LQR cannot enforce limits, such as the minimum gap to the car ahead and the bounds on the acceleration, and the LQR uses one fixed gain computed in advance instead of planning while the car drives.
---
