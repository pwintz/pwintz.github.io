---
published: false
title: Zero Dynamics Manifold
term: zero dynamics manifold
applies_to: control-affine systems with outputs
synonyms: [zero dynamics surface]
levels:
  graduate:
    text: |-
      Consider a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$ with the [output](/dictionary/definitions/output-control-system) $y = h(\vect{x})$ and [relative degree](/dictionary/definitions/relative-degree) $r$.
      The _zero dynamics manifold_ of the system is the set of states at which the output and its first $r - 1$ time derivatives are $0$:

      $$\mathcal{Z} = \setdef{\vect{x} \suchthat h(\vect{x}) = L_f h(\vect{x}) = \cdots = L_f^{r - 1} h(\vect{x}) = 0},$$

      where $L_f^k h$ is the $k$th [Lie derivative](/dictionary/definitions/lie-derivative) of $h$ along $f$.
properties:
  - |-
    The zero dynamics manifold is a [manifold](/dictionary/definitions/manifold) of dimension $n - r$ near each point where the system has [relative degree](/dictionary/definitions/relative-degree) $r$.
  - |-
    The zero dynamics manifold is [forward invariant](/dictionary/definitions/forward-invariant) for the [closed loop](/dictionary/definitions/closed-loop) under the input $u^{\ast}(\vect{x}) = -L_f^r h(\vect{x}) / (L_g L_f^{r - 1} h(\vect{x}))$.
  - |-
    The [zero dynamics](/dictionary/definitions/zero-dynamics) are the dynamics of the [closed loop](/dictionary/definitions/closed-loop) under $u^{\ast}$, restricted to the zero dynamics manifold.
---
### Zero dynamics manifolds in robot walking

In the control of walking robots, the output $y = h(\vect{x})$ measures how far the joints are from a desired gait, called virtual constraints.
A [controller](/dictionary/definitions/controller) drives the output to $0$, which brings the state to the zero dynamics manifold, and the motion on the [manifold](/dictionary/definitions/manifold), together with the impacts of the feet, decides whether the robot walks stably.
For a robot with one degree of underactuation, the manifold is two-dimensional, which makes the stability of the gait easy to check.
