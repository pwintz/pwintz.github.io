---
title: 'The $1$-form $\omega = x \dy - y \dx$ on $\reals^2$'
level: undergraduate
description: |-
  The function $\omega$ assigns to each point $(x, y)$ the covector $\omega_{(x, y)}$ such that, for each vector $\vect{v} = (v_1, v_2)$ in $\reals^2$,

  $$\omega_{(x, y)}(\vect{v}) = x v_2 - y v_1.$$

  This number is the signed area of the parallelogram spanned by $(x, y)$ and $\vect{v}$.
is: [
  one_form,
  differential_form
]
is_not: [covector]
why:
  one_form: >-
    The function $\omega$ is a one-form, because it assigns to each point $(x, y)$ a covector, $\omega_{(x, y)}$, which depends continuously on $(x, y)$.
  differential_form: >-
    The function $\omega$ is a differential form of degree $1$, because it assigns to each point $(x, y)$ a linear function of one vector, $\omega_{(x, y)}$, which depends continuously on $(x, y)$.
  covector: >-
    The function $\omega$ is not a covector, because it assigns a different covector to each point of the plane.
    The value of $\omega$ at one point is a covector, such as $\omega_{(1, 0)} : \vect{v} \mapsto v_2$.
---
