---
published: false
title: Differential Form
term: differential form
applies_to: open sets and manifolds
synonyms: ['$k$-form']
background: |-
  Some [integrals](/dictionary/definitions/integral) along [curves](/dictionary/definitions/curve), such as the [work](/dictionary/definitions/work) done by a [force](/dictionary/definitions/force) along a path, add up small amounts, one for each small step along the curve.
  A differential form is the rule that gives the amount for each step, so that it can be integrated along curves, and, for $k$-forms with $k \geq 2$, over surfaces and higher-dimensional regions.
  The [differential](/dictionary/definitions/differential) of a function is a differential form, and so is each integrand of a line, surface, or volume integral.
levels:
  elementary:
    text: |-
      Imagine walking through a park on a windy day.
      Each small step you take is helped by the wind if you walk with it, and slowed by the wind if you walk against it.
      A _differential 1-form_ is a rule that tells, for each place and each small step from that place, how much the step is helped or slowed by the wind.
      Adding up these amounts over all the steps of a walk gives how much the wind helped or slowed the whole walk.
    figure:
      widget: one-form-walk
      params:
        words: true
      alt: |-
        A curved walk from a point A through a point C to a point B, through a wind that turns around a center, cut into eight steps.
        Each step is marked as helped by the wind or slowed by the wind.
        The points A, B, and C can be moved.
    # caveat: |-
    #   This level describes only $1$-forms, which measure steps.
    #   Other differential forms measure small pieces of surfaces or of solid shapes.
  high-school:
    context: vector calculus
    text: |-
      Consider two functions $a(x, y)$ and $b(x, y)$ on the plane.
      The _differential $1$-form_ $\omega = a \dx + b \dy$ is the rule that assigns to each point $(x, y)$ and each [vector](/dictionary/definitions/vector) $\vect{v} = (v_1, v_2)$ the number

      $$\omega_{(x, y)}(\vect{v}) = a(x, y) \, v_1 + b(x, y) \, v_2.$$

      If $\vect{v}$ is a small step from $(x, y)$, then $\omega_{(x, y)}(\vect{v})$ is a small amount, such as the [work](/dictionary/definitions/work) done by a [force](/dictionary/definitions/force) over that step, and integrating $\omega$ along a curve adds up these amounts over the steps along the curve.
    figure:
      widget: one-form-walk
      params:
        steps: 6
      alt: |-
        The 1-form ω = −(y/2) dx + (x/2) dy on the plane, drawn as a field of arrows (a, b), and a curved walk from A through C to B cut into n steps, where n can be changed.
        Each step is marked by the sign of ω at its start point applied to the step.
        The sum of the values of ω over all of the steps is given.
        The points A, B, and C can be moved.
    caveat: |-
      This level defines only $1$-forms on the plane.
      A $k$-form takes $k$ vectors at each point instead of one, such as the two sides of a small parallelogram for a $2$-form.
  undergraduate:
    context: vector calculus
    text: |-
      Consider a natural number $k$ and an [open set](/dictionary/definitions/open-set) $U$ in $\reals^n$.
      A *differential $k$-form* on $U$ is a function $\omega$ that assigns to each point $x$ of $U$ an [alternating](/dictionary/definitions/alternating-map) [multilinear](/dictionary/definitions/multilinear-map) function $\omega_x$ of $k$ [vectors](/dictionary/definitions/vector) in $\reals^n$, such that $\omega_x$ depends [continuously](/dictionary/definitions/continuous) on $x$.
    figure:
      widget: form-calculator
      params:
        mode: two-form
        coefficients: [3]
        u: [2, 1]
        v: [1, 3]
      alt: |-
        A calculator for a 2-form ω = c dx₁ ∧ dx₂ on ℝ² at one point, with a box for its coefficient c.
        Below it, under "Evaluate ω at u and v", are boxes for the entries of two column vectors u and v.
        It works out ω(u, v) = c (u₁ v₂ − u₂ v₁) from the coefficient and the signed area of the parallelogram of u and v, and shows that ω(v, u) = −ω(u, v).
  graduate:
    context: differential geometry
    text: |-
      Consider a smooth [manifold](/dictionary/definitions/manifold) $M$ and a natural number $k$.
      A *differential $k$-form* on $M$ is a [continuous](/dictionary/definitions/continuous) [tensor](/dictionary/definitions/tensor) field on $M$ whose value at each point $p$ is an [alternating](/dictionary/definitions/alternating-map) $k$-tensor on the [tangent space](/dictionary/definitions/tangent-space) $T_p M$: a continuous [section](/dictionary/definitions/section-of-a-vector-bundle) of the [vector bundle](/dictionary/definitions/vector-bundle) $\Lambda^k T^{\ast} M$.
properties:
  - |-
    A $0$-form is a function, and a $1$-form is a field of [covectors](/dictionary/definitions/covector), such as the [differential](/dictionary/definitions/differential) $\diff{f}$ of a function $f$.
  - |-
    A $k$-form can be integrated over an oriented $k$-dimensional surface (a curve for $k = 1$) without choosing coordinates.
  - |-
    The [exterior derivative](/dictionary/definitions/exterior-derivative) $\diff{}$ maps $k$-forms to $(k + 1)$-forms and satisfies $\diff{} \circ \diff{} = 0$.
    On $\reals^3$, the exterior derivative combines the [gradient](/dictionary/definitions/gradient), the [curl](/dictionary/definitions/curl), and the [divergence](/dictionary/definitions/divergence).
---
### From $1$-Forms to $k$-Forms

A $1$-form assigns a number to each small step $\vect{v}$, such as the [work](/dictionary/definitions/work) done by a [force](/dictionary/definitions/force) over that step.
See [this example](/dictionary/examples/work-of-the-force-minus-y-x-as-a-1-form).
A $2$-form assigns a number to each small parallelogram spanned by two steps $\vect{u}$ and $\vect{v}$, such as the amount of fluid that flows through the parallelogram each second.
Such an amount has the properties that the undergraduate definition requires of $\omega_x$:

1. Stretching one side of the parallelogram by a factor multiplies the amount by that factor, and joining two parallelograms that share a side adds their amounts.
   Thus, $\omega_x(\vect{u}, \vect{v})$ is linear in $\vect{u}$ and linear in $\vect{v}$, so $\omega_x$ is [multilinear](/dictionary/definitions/multilinear-map).
2. If $\vect{u} = \vect{v}$, then the parallelogram is flat, so no fluid flows through it, and $\omega_x(\vect{v}, \vect{v}) = 0$.
   Thus, $\omega_x$ is [alternating](/dictionary/definitions/alternating-map).
3. Swapping $\vect{u}$ and $\vect{v}$ reverses the orientation of the parallelogram, which reverses the direction counted as positive flow, so $\omega_x(\vect{v}, \vect{u}) = -\omega_x(\vect{u}, \vect{v})$.
   This sign change follows from the first two properties.

In the same way, a $k$-form assigns a number to each small $k$-dimensional parallelepiped, which is spanned by $k$ vectors.

### Differential Forms in Coordinates

In [coordinates](/dictionary/definitions/coordinate-system) on an open set $U$ in $\reals^n$, every $k$-form can be written as

$$\omega = \sum_{i_1 < \dots < i_k} f_{i_1 \cdots i_k}(x) \dx_{i_1} \wedge \dots \wedge \dx_{i_k}.$$

Here, $\dx_i$ is the $1$-form that takes a vector $\vect{v}$ to its $i$th entry $v_i$, and $\wedge$ is the [wedge product](/dictionary/definitions/wedge-product), which combines $k$ one-forms into a $k$-form.
For two one-forms, the wedge product is

$$(\dx_i \wedge \dx_j)(\vect{u}, \vect{v}) = u_i v_j - u_j v_i,$$

which is the signed area of the parallelogram spanned by $\vect{u}$ and $\vect{v}$, projected onto the $x_i x_j$-plane.

### Smooth Forms

Most texts work with _smooth_ differential forms, whose coefficients $f_{i_1 \cdots i_k}$ are smooth functions.
