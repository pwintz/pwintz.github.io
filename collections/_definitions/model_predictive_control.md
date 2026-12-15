---
# TODO: Add a figure illustrating the computation of the MPC control.
title: Model Predictive Control
term: model predictive control
applies_to: control laws
synonyms: [MPC, receding horizon control]
background: |-
  Many controllers, such as a [PID controller](/dictionary/definitions/pid-control), compute the input from the current and past measurements without looking ahead, so they cannot plan for limits such as a top acceleration or a safe distance to the car in front.
  A [model](/dictionary/definitions/model-control-system) of the system predicts how the system will respond to inputs. 
  This is prediction is used in a constrained [optimization problem](/dictionary/definitions/optimization-problem) to find a control input that produces a predicted trajectory that minimizes a cost function while satisfying constraints.
levels:
  high-school:
    text: |-
      Consider a controller that has a [model](/dictionary/definitions/model-control-system) of the system it controls, which predicts how the system will respond to inputs.
      In _model predictive control_, the controller repeats three steps [periodically](/dictionary/definitions/periodic):

      1. measure the current state of the system,
      2. use the model to find the plan of inputs over a fixed stretch of the future that gives the best predicted behavior while obeying the system's limits, and
      3. apply the plan only for a short time.

      The controller then measures again and makes a new plan, so each plan looks the same length of time into the future.
  undergraduate:
    context: discrete-time control systems
    text: |-
      Consider a discrete-time system $\vect{x}_{k+1} = f(\vect{x}_k, \vect{u}_k)$ with state constraints $\vect{x}_k \in X$ and input constraints $\vect{u}_k \in U$, a horizon length $N$, a stage cost $\ell$, a terminal cost $V_f$, and a terminal set $X_f$.
      In _model predictive control_ (MPC), the controller measures the state $\vect{x}_k$ at each time $k$ and solves the [optimization problem](/dictionary/definitions/optimization-problem)

      $$\begin{aligned}
      \operatorname*{minimize}_{\vect{u}_{0 \mid k}, \dots, \vect{u}_{N-1 \mid k}} \quad & V_f(\vect{x}_{N \mid k}) + \sum_{j=0}^{N-1} \ell(\vect{x}_{j \mid k}, \vect{u}_{j \mid k}) \\
      \text{subject to} \quad & \vect{x}_{0 \mid k} = \vect{x}_k, \\
      & \vect{x}_{j+1 \mid k} = f(\vect{x}_{j \mid k}, \vect{u}_{j \mid k}) \text{ for } j = 0, \dots, N - 1, \\
      & \vect{x}_{j \mid k} \in X \text{ and } \vect{u}_{j \mid k} \in U \text{ for } j = 0, \dots, N - 1, \\
      & \vect{x}_{N \mid k} \in X_f,
      \end{aligned}$$

      where $\vect{x}_{j \mid k}$ is the state predicted $j$ steps after time $k$.
      The controller applies the first input of the [minimizer](/dictionary/definitions/minimizer), $\vect{u}_k = \vect{u}_{0 \mid k}^{\ast}$, and solves the problem again at time $k + 1$ from the new state.
properties:
  - |-
    Model predictive control enforces constraints on the inputs and the states, such as the limits of an actuator or a safe distance.
  - |-
    With a suitable terminal set $X_f$ and terminal cost $V_f$, the [closed loop](/dictionary/definitions/closed-loop) is stable.
---
The name "receding horizon control" comes from the horizon: the end of the predictions, $N$ steps ahead, moves forward as time goes on.

<!-- Model predictive control was first used in the process industries in the 1970s and 1980s, in methods such as dynamic matrix control ([Cutler and Ramaker](https://www.semanticscholar.org/paper/d8e3cd0bf038ee88e485db25f25e0d708fc15b00)) and model algorithmic control ([Richalet and others](https://doi.org/10.1016/0005-1098%2878%2990001-8)). -->

A [moving horizon estimator](/dictionary/definitions/moving-horizon-estimator) solves a similar [optimization problem](/dictionary/definitions/optimization-problem) over a horizon in the past, to [estimate](/dictionary/definitions/estimator) the state.

### Stability

Model predictive control is used to render a point asymptotically stable, but MPC does not produce stability for every choice of costs and horizon.
The usual way to ensure stability is to choose $X_f$ and $V_f$ such that $X_f$ is [controlled invariant](/dictionary/definitions/controlled-invariant) and $V_f$ is a [control Lyapunov function](/dictionary/definitions/control-lyapunov-function) on $X_f$ that decreases by at least the stage cost at each step.
Then the [closed loop](/dictionary/definitions/closed-loop) is stable.

The same conditions on $X_f$ and $V_f$ ensure _recursive feasibility_: if the [optimization problem](/dictionary/definitions/optimization-problem) has a solution at time $0$, then the optimization problem has a solution at every later time.

### Linear Models

If the model is linear, the costs are convex and quadratic, and $X$, $U$, and $X_f$ are polyhedra, then the [optimization problem](/dictionary/definitions/optimization-problem) is a quadratic program, and the MPC feedback $\vect{u}_k = \kappa(\vect{x}_k)$ is a continuous, piecewise affine function of the state.
See [this example](/dictionary/examples/mpc-with-a-quadratic-cost-and-the-input-bound-abs-u-leq-1).

If the model is linear, the costs are quadratic, there are no constraints, and $V_f(\vect{x}) = \vect{x}\trans P \vect{x}$, where $P$ solves the discrete-time algebraic Riccati equation, then model predictive control gives the same feedback as the discrete-time [linear–quadratic regulator](/dictionary/definitions/linear-quadratic-regulator), for every horizon $N \geq 1$.
See [this example](/dictionary/examples/unconstrained-mpc-with-the-riccati-terminal-cost).

### Computation

The controller must solve the optimization problem within each sampling period, which limits model predictive control to systems that are slow enough, or [optimization problems](/dictionary/definitions/optimization-problem) that are small enough, for the computer that runs the controller.
