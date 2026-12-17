---
published: false
title: One-Form
term: one-form
applies_to: open sets and manifolds
synonyms: [differential one-form, '$1$-form', covector field]
levels:
  undergraduate:
    context: vector calculus
    text: |-
      Consider an [open set](/dictionary/definitions/open-set) $U$ in $\reals^n$.
      A _one-form_ on $U$ is a function $\omega$ that assigns to each point $x$ of $U$ a [covector](/dictionary/definitions/covector) $\omega_x$ on $\reals^n$, such that $\omega_x$ depends [continuously](/dictionary/definitions/continuous) on $x$.
      In coordinates, each one-form $\omega$ on $U$ is written

      $$\omega = a_1 \dx_1 + \dots + a_n \dx_n,$$

      where $a_1, \dots, a_n$ are continuous functions on $U$, and $\omega_x(\vect{v}) = a_1(x) \, v_1 + \dots + a_n(x) \, v_n$ for each vector $\vect{v}$ in $\reals^n$.
  graduate:
    context: differential geometry
    text: |-
      Consider a smooth [manifold](/dictionary/definitions/manifold) $M$.
      A _one-form_ on $M$ is a smooth function $\omega$ that assigns to each point $x$ of $M$ a [covector](/dictionary/definitions/covector) $\omega_x$ in the cotangent space $T_x^{\ast} M$.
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
In linear algebra, some texts call a [covector](/dictionary/definitions/covector) on a [vector space](/dictionary/definitions/vector-space) a one-form, because a covector is an [alternating](/dictionary/definitions/alternating-map) [multilinear map](/dictionary/definitions/multilinear-map) of one vector.
In vector calculus and differential geometry, a one-form assigns a covector to each point, so a covector is the value of a one-form at one point.
