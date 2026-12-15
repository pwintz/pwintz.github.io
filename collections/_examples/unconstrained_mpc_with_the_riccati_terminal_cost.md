---
published: false
title: 'Unconstrained linear model predictive control with the Riccati terminal cost'
level: graduate
description: >-
  Consider the linear system $\vect{x}_{k+1} = A \vect{x}_k + B \vect{u}_k$ with no constraints on the state or the input.
  At each time $k$, the controller minimizes $\vect{x}_{N \mid k}\trans P \vect{x}_{N \mid k} + \sum_{j=0}^{N-1} (\vect{x}_{j \mid k}\trans Q \vect{x}_{j \mid k} + \vect{u}_{j \mid k}\trans R \vect{u}_{j \mid k})$ over the next $N$ inputs, with no constraints, where $P$ is the stabilizing solution of the discrete-time algebraic Riccati equation, and applies the first input.
is: [linear_controller, linear_quadratic_regulator, model_predictive_control]
why:
  linear_controller: >-
    Model predictive control with a quadratic cost and no constraints is a linear controller, because the minimizer of a quadratic cost subject to linear equations, with no inequality constraints, is a linear function of the initial state $\vect{x}_k$.
  linear_quadratic_regulator: >-
    Model predictive control with a quadratic cost, no constraints, and the Riccati terminal cost gives the same feedback as the discrete-time linear–quadratic regulator.
    The terminal cost $\vect{x}\trans P \vect{x}$ is the minimum cost of the infinite-horizon problem from $\vect{x}$, so, by the dynamic programming principle, minimizing the first $N$ stage costs plus $\vect{x}_{N \mid k}\trans P \vect{x}_{N \mid k}$ gives the same inputs as minimizing the infinite-horizon cost.
    The first input is therefore $\vect{u}_k = -K \vect{x}_k$, the LQR feedback, for every horizon $N \geq 1$.
---
