---
published: false
title: Delay Embedding Theorem
term: delay embedding theorem
applies_to: dynamical systems observed through measurements
levels:
  undergraduate:
    text: |-
      Consider a dynamical system whose state $\vect{x}(t)$ cannot be measured, except through one number $y(t) = h(\vect{x}(t))$ at each time.
      A _delay embedding theorem_ is a theorem that gives conditions under which the vector of delayed measurements

      $$\big( y(t), y(t - \tau), y(t - 2 \tau), \dots, y(t - (k - 1) \tau) \big),$$

      for a delay $\tau > 0$ and a large enough $k$, determines the state $\vect{x}(t)$ through a smooth change of coordinates.
  graduate:
    text: |-
      Consider a [compact](/dictionary/definitions/compact) [smooth](/dictionary/definitions/smooth) [manifold](/dictionary/definitions/manifold) $M$ of [dimension](/dictionary/definitions/dimension-manifold) $d$, a smooth map $\varphi : M \to M$ with a smooth inverse, and a smooth function $h : M \to \reals$.
      The _delay embedding theorem_ (Takens' theorem) states that, for a generic pair $(\varphi, h)$, the _delay map_

      $$\Phi(\vect{x}) = \big( h(\vect{x}), h(\varphi(\vect{x})), h(\varphi^2(\vect{x})), \dots, h(\varphi^{2d}(\vect{x})) \big)$$

      is a [topological embedding](/dictionary/definitions/topological-embedding) of $M$ into $\reals^{2d + 1}$ whose inverse is also smooth.
      Here, "generic" means that the pairs $(\varphi, h)$ with this property form an open, [dense](/dictionary/definitions/dense-set) set of pairs.
properties:
  - |-
    For a flow, the map $\varphi$ is the flow over the delay $\tau$, and the delay map lists the measurements $h(\vect{x}(t)), h(\vect{x}(t + \tau)), \dots$ along a solution.
  - |-
    A delay [embedding](/dictionary/definitions/topological-embedding) preserves the quantities that do not depend on coordinates, such as the dimension of an [attractor](/dictionary/definitions/attractor) and its Lyapunov exponents.
---
### Reconstructing attractors

Delay embedding theorems justify _attractor reconstruction_: plotting the vectors of delayed values of a single measured signal, such as a [voltage](/dictionary/definitions/voltage) or a temperature, draws a picture of the system's [attractor](/dictionary/definitions/attractor) whose shape is the shape of the true attractor in unknown coordinates.
Later delay embedding theorems replace the [manifold](/dictionary/definitions/manifold) $M$ by a [compact](/dictionary/definitions/compact) set, such as a fractal attractor, and replace $2d + 1$ by a number larger than twice its box-counting dimension.

### Choosing the delay and the number of delays

The theorems hold for almost every delay $\tau$, but data are finite and noisy.
In practice, $\tau$ is chosen so that successive delayed values are neither nearly equal nor unrelated, and $k$ is increased until neighboring points in $\reals^k$ stay neighbors when $k$ grows by one.
