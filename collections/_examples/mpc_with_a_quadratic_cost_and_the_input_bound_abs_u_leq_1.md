---
published: false
title: 'Linear model predictive control with input bound'
level: undergraduate
description: >-
  Consider the linear system $\vect{x}_{k+1} = A \vect{x}_k + B u_k$ with a scalar input $u_k$ and the input bound $\abs{u_k} \leq 1$.
  At each time $k$, the controller minimizes $\vect{x}_{N \mid k}\trans P \vect{x}_{N \mid k} + \sum_{j=0}^{N-1} (\vect{x}_{j \mid k}\trans Q \vect{x}_{j \mid k} + R u_{j \mid k}^2)$ over the next $N$ inputs, subject to $\abs{u_{j \mid k}} \leq 1$, where $P$ is the solution of the discrete-time algebraic Riccati equation, and applies the first input.
is: [model_predictive_control]
is_not: [linear_controller, linear_quadratic_regulator]
why:
  linear_controller: >-
    Model predictive control with the input bound $\abs{u_k} \leq 1$ is not a linear controller, because every input that it produces satisfies $\abs{u_k} \leq 1$, but a linear state feedback $u = K \vect{x}$ with $K \neq 0$ takes arbitrarily large values for large states.
    The feedback is piecewise affine: it is linear in a region around the origin where the bound is not active, and a different affine function of the state in each of several other regions.
  linear_quadratic_regulator: >-
    Model predictive control with the input bound $\abs{u_k} \leq 1$ is not the linear–quadratic regulator, because the LQR minimizes its cost over inputs without bounds, and the LQR input $-K \vect{x}$ exceeds the bound for large states.
    Near the origin, where the optimal inputs satisfy the bound, this model predictive controller gives the same input as the discrete-time LQR.
  model_predictive_control: >-
    Model predictive control with the input bound $\abs{u_k} \leq 1$ solves a quadratic program at each time, because the model is linear, the cost is quadratic, and the bound is a pair of linear inequalities on each input.
---
