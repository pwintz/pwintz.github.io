---
published: false
title: Controllability Gramian
term: controllability Gramian
applies_to: linear control systems
synonyms: ['$W_c$']
levels:
  undergraduate:
    context: linear time-invariant systems
    text: |-
      Consider a linear [time-invariant](/dictionary/definitions/time-invariant) control system $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ and a time $T > 0$.
      The _controllability Gramian_ of the system over the interval $[0, T]$ is the matrix

      $$W_c(T) = \int_0^T e^{A t} B B\trans e^{A\trans t} \dt.$$
  graduate:
    context: linear time-varying systems
    text: |-
      Consider a linear time-varying control system $\dot{\vect{x}} = A(t) \vect{x} + B(t) \vect{u}$ with the state transition matrix $\Phi(t, \tau)$, and times $t_0 < t_1$.
      The _controllability Gramian_ of the system over the interval $[t_0, t_1]$ is the matrix

      $$W_c(t_0, t_1) = \int_{t_0}^{t_1} \Phi(t_1, \tau) B(\tau) B(\tau)\trans \Phi(t_1, \tau)\trans \diff{\tau}.$$
properties:
  - |-
    The controllability Gramian is [symmetric](/dictionary/definitions/symmetric-matrix) and [positive semidefinite](/dictionary/definitions/positive-semidefinite-matrix).
  - |-
    A linear [time-invariant](/dictionary/definitions/time-invariant) system is [controllable](/dictionary/definitions/controllable) if and only if $W_c(T)$ is [invertible](/dictionary/definitions/invertible-matrix) for some $T > 0$, which happens if and only if $W_c(T)$ is invertible for every $T > 0$.
  - |-
    If $W_c(T)$ is [invertible](/dictionary/definitions/invertible-matrix), then the input

    $$\vect{u}(t) = B\trans e^{A\trans (T - t)} W_c(T)\invs \bigl(\vect{x}_f - e^{A T} \vect{x}_0\bigr)$$

    steers the state from $\vect{x}_0$ at time $0$ to $\vect{x}_f$ at time $T$.
    Among all inputs that do so, this input has the least energy $\int_0^T \norm{\vect{u}(t)}^2 \dt$, which is equal to

    $$\bigl(\vect{x}_f - e^{A T} \vect{x}_0\bigr)\trans W_c(T)\invs \bigl(\vect{x}_f - e^{A T} \vect{x}_0\bigr).$$
  - |-
    If $A$ is a [Hurwitz matrix](/dictionary/definitions/hurwitz-matrix), then the limit $W_c = \lim_{T \to \infty} W_c(T)$ exists and is the unique solution of the [Lyapunov equation](/dictionary/definitions/lyapunov-equation)

    $$A W_c + W_c A\trans + B B\trans = 0.$$
  - |-
    The controllability Gramian of $(A, B)$ is the [observability Gramian](/dictionary/definitions/observability-gramian) of the dual system $(A\trans, B\trans)$.
---
The controllability Gramian is the Gram matrix of the rows of $e^{A t} B$, using the [$L^2$ inner product](/dictionary/definitions/l2-inner-product) on $[0, T]$.
It is named after Jørgen Pedersen Gram, and some authors spell it "Grammian."

For the time-varying system, some books use $\Phi(t_0, \tau)$ instead of $\Phi(t_1, \tau)$, which gives the Gramian for steering a state to $\vect{0}$ ([controllability](/dictionary/definitions/controllable)) instead of steering $\vect{0}$ to a state ([reachability](/dictionary/definitions/reachable)).
For [time-invariant](/dictionary/definitions/time-invariant) systems, both Gramians are [invertible](/dictionary/definitions/invertible-matrix) for the same systems.

In model reduction, a [realization](/dictionary/definitions/state-space-realization) is called _balanced_ if its controllability Gramian and its [observability Gramian](/dictionary/definitions/observability-gramian) are equal and diagonal.
