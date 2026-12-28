---
# TODO (Claude): Add a figure.
title: One-Form
term: one-form
applies_to: open sets and manifolds
synonyms: [differential one-form, '$1$-form', covector field]
levels:
  high-school:
    context: vector calculus
    text: |-
      A _one-form_ on $\reals^3$ is a function $\omega$ that assigns to each point $(x, y, z)$ and each [vector](/dictionary/definitions/vector) $\vect{v} = (v_1, v_2, v_3)$ the number

      $$\omega_{(x, y, z)}(\vect{v}) = a(x, y, z) \, v_1 + b(x, y, z) \, v_2 + c(x, y, z) \, v_3,$$

      where $a$, $b$, and $c$ are [continuous](/dictionary/definitions/continuous) functions from $\reals^3$ to $\reals$.
      
      The one-form $\omega$ is written

      $$\omega = a \dx + b \dy + c \dz.$$

      The symbols $\dx$, $\dy$, and $\dz$ are defined as the one-forms that give the entries of $\vect{v}$ at every point:

      $$\dx(\vect{v}) = v_1, \quad \dy(\vect{v}) = v_2, \quad \dz(\vect{v}) = v_3.$$

      If $\vect{v}$ is a step from one point to another, then $\dx(\vect{v})$ is the change in $x$, $\dy(\vect{v})$ is the change in $y$, and $\dz(\vect{v})$ is the change in $z$.
  undergraduate:
    context: vector calculus
    text: |-
      Consider an [open set](/dictionary/definitions/open-set) $U$ in $\reals^n$.
      A _one-form_ on $U$ is a function $\omega$ that assigns to each point $x$ of $U$ a [covector](/dictionary/definitions/covector) $\omega_x$ on $\reals^n$, such that $\omega_x$ depends [continuously](/dictionary/definitions/continuous) on $x$.
      In coordinates, each one-form $\omega$ on $U$ is written

      $$\omega = a_1 \dx_1 + \dots + a_n \dx_n,$$

      where $a_1, \dots, a_n$ are continuous functions on $U$, and $\dx_i$ is the one-form that assigns to each point of $U$ the covector $\vect{v} \mapsto v_i$, which gives the $i$th entry of a vector $\vect{v}$ in $\reals^n$.
      That is, for each point $x$ of $U$ and each vector $\vect{v}$ in $\reals^n$,

      $$\omega_x(\vect{v}) = a_1(x) \, v_1 + \dots + a_n(x) \, v_n.$$
  graduate:
    context: differential geometry
    text: |-
      Consider a smooth [manifold](/dictionary/definitions/manifold) $M$.
      A _one-form_ on $M$ is a smooth function $\omega$ that assigns to each point $x$ of $M$ a [covector](/dictionary/definitions/covector) $\omega_x$ in the [cotangent space](/dictionary/definitions/cotangent-space) $T_x^{\ast} M$.
properties:
  - |-
    A one-form is a [differential form](/dictionary/definitions/differential-form) of degree $1$.
  - |-
    A one-form on a [manifold](/dictionary/definitions/manifold) $M$ is a smooth [section](/dictionary/definitions/section-of-a-vector-bundle) of the cotangent bundle $T^{\ast} M$.
  - |-
    The [differential](/dictionary/definitions/differential) $\diff{f}$ of a [differentiable](/dictionary/definitions/differentiable) function $f$ is a one-form.
  - |-
    The [wedge product](/dictionary/definitions/wedge-product) of two one-forms is a two-form.
---
### The Notation $\dx_i$

The one-form $\dx_i$ is the [differential](/dictionary/definitions/differential) of the function $x \mapsto x_i$, which gives the $i$th coordinate of a point $x$.
If $\vect{v}$ is a step from $x$ to $x + \vect{v}$, then $\dx_i$ gives the change in the $i$th coordinate, $v_i$.

### One-Forms and Covectors

In linear algebra, some texts call a [covector](/dictionary/definitions/covector) on a [vector space](/dictionary/definitions/vector-space) a one-form, because a covector is an [alternating](/dictionary/definitions/alternating-map) [multilinear map](/dictionary/definitions/multilinear-map) of one vector.
In vector calculus and differential geometry, a one-form assigns a covector to each point, so a covector is the value of a one-form at one point.
