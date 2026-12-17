---
published: false
title: Exterior Derivative
term: exterior derivative
applies_to: differential forms
synonyms: ['$\diff{\omega}$']
levels:
  undergraduate:
    context: vector calculus
    text: |-
      Consider an [open set](/dictionary/definitions/open-set) $U$ in $\reals^n$ and a [differential $k$-form](/dictionary/definitions/differential-form) on $U$,

      $$\omega = \sum_{i_1 < \dots < i_k} f_{i_1 \cdots i_k} \dx_{i_1} \wedge \dots \wedge \dx_{i_k},$$

      whose coefficients $f_{i_1 \cdots i_k}$ are [continuously differentiable](/dictionary/definitions/continuously-differentiable).
      The _exterior derivative_ of $\omega$ is the $(k + 1)$-form

      $$\diff{\omega} = \sum_{i_1 < \dots < i_k} \sum_{j = 1}^{n} \frac{\partial f_{i_1 \cdots i_k}}{\partial x_j} \dx_j \wedge \dx_{i_1} \wedge \dots \wedge \dx_{i_k},$$

      where $\wedge$ is the [wedge product](/dictionary/definitions/wedge-product).
  graduate:
    context: differential geometry
    text: |-
      Consider a smooth [manifold](/dictionary/definitions/manifold) $M$, and, for each natural number $k$, the space $\Omega^k(M)$ of smooth [differential $k$-forms](/dictionary/definitions/differential-form) on $M$.
      The _exterior derivative_ is the unique family of [linear maps](/dictionary/definitions/linear-map) $\diff{} : \Omega^k(M) \to \Omega^{k + 1}(M)$ such that

      1. for each smooth function $f$ (a $0$-form), $\diff{f}$ is the [differential](/dictionary/definitions/differential) of $f$,
      2. for each $k$-form $\alpha$ and each form $\beta$, $\diff{(\alpha \wedge \beta)} = \diff{\alpha} \wedge \beta + (-1)^k \alpha \wedge \diff{\beta}$, and
      3. $\diff{(\diff{\omega})} = 0$ for each form $\omega$.
properties:
  - |-
    For a function $f$, the exterior derivative is the [differential](/dictionary/definitions/differential),

    $$\diff{f} = \frac{\partial f}{\partial x_1} \dx_1 + \dots + \frac{\partial f}{\partial x_n} \dx_n.$$
  - |-
    Applying the exterior derivative twice gives zero: $\diff{(\diff{\omega})} = 0$.
  - |-
    On $\reals^3$, the exterior derivative of a $0$-form, a $1$-form, and a $2$-form corresponds to the [gradient](/dictionary/definitions/gradient), the [curl](/dictionary/definitions/curl), and the [divergence](/dictionary/definitions/divergence).
  - |-
    The generalized Stokes' theorem states that, for a $(k - 1)$-form $\omega$ and an oriented $k$-dimensional region $D$ with boundary $\partial D$,

    $$\int_D \diff{\omega} = \int_{\partial D} \omega.$$
---
### The Exterior Derivative in the Plane

For the $1$-form $\omega = P \dx + Q \dy$ on $\reals^2$, the exterior derivative is

$$\diff{\omega} = \frac{\partial P}{\partial y} \dy \wedge \dx + \frac{\partial Q}{\partial x} \dx \wedge \dy = \left( \frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} \right) \dx \wedge \dy,$$

because $\dx \wedge \dx = \dy \wedge \dy = 0$ and $\dy \wedge \dx = -\dx \wedge \dy$.
In this case, Stokes' theorem is Green's theorem.
