---
published: false
title: Fundamental Matrix
term: fundamental matrix
applies_to: linear systems of differential equations
synonyms: [fundamental matrix solution]
levels:
  undergraduate:
    text: |-
      Consider the [linear system](/dictionary/definitions/linear-system) $\dot{\vect{x}} = A(t) \vect{x}$ with $n$ states, where $A(t)$ is an $n \times n$ matrix for each time $t$.
      A _fundamental matrix_ of the system is a matrix function $\Phi(t)$ whose $n$ columns are [linearly independent](/dictionary/definitions/linearly-independent) solutions of the system.
properties:
  - |-
    A matrix function $\Phi$ is a fundamental matrix if and only if $\dot{\Phi}(t) = A(t) \Phi(t)$ for every $t$ and $\Phi(t_0)$ is [invertible](/dictionary/definitions/invertible-matrix) for some time $t_0$.
  - |-
    A fundamental matrix $\Phi(t)$ is [invertible](/dictionary/definitions/invertible-matrix) at every time $t$.
  - |-
    Every solution of $\dot{\vect{x}} = A(t) \vect{x}$ is $\vect{x}(t) = \Phi(t) \vect{c}$ for some constant vector $\vect{c}$.
  - |-
    The solution that starts from $\vect{x}(t_0) = \vect{x}_0$ is

    $$\vect{x}(t) = \Phi(t) \Phi(t_0)\invs \vect{x}_0.$$
  - |-
    If $\Phi$ is a fundamental matrix, then the fundamental matrices of the system are the products $\Phi(t) C$ for [invertible](/dictionary/definitions/invertible-matrix) constant matrices $C$.
  - |-
    If $A$ is constant, then the [matrix exponential](/dictionary/definitions/matrix-exponential) $e^{A t}$ is the fundamental matrix such that $\Phi(0) = I$.
---
### The state transition matrix

The product $\Phi(t, t_0) = \Phi(t) \Phi(t_0)\invs$ is called the _state transition matrix_, or the _principal fundamental matrix_ at $t_0$.
It does not depend on which fundamental matrix $\Phi$ is used, and it maps the state at time $t_0$ to the state at time $t$.

### Abel's formula

The [determinant](/dictionary/definitions/determinant) of a fundamental matrix, called the _Wronskian_ of its columns, satisfies

$$\det \Phi(t) = \det \Phi(t_0) \exp \left( \int_{t_0}^{t} \traceOf{A(\tau)} \diff{\tau} \right).$$

So $\det \Phi(t)$ is either $0$ for every $t$ or nonzero for every $t$.
