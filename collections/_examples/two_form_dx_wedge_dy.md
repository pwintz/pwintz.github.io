---
published: false
title: 'The $2$-form $\dx \wedge \dy$ on $\reals^2$'
level: undergraduate
is: [
  differential_form,
  wedge_product
]
values:
  wedge_product: '$(\dx \wedge \dy)(\vect{u}, \vect{v}) = u_1 v_2 - u_2 v_1$'
why:
  differential_form: |-
    The $2$-form $\dx \wedge \dy$ on $\reals^2$ is a differential form, because it assigns to each point the alternating bilinear function $(\vect{u}, \vect{v}) \mapsto u_1 v_2 - u_2 v_1$.
    Swapping $\vect{u}$ and $\vect{v}$ changes the sign of the value.
  wedge_product: |-
    The $2$-form $\dx \wedge \dy$ on $\reals^2$ is the wedge product of the $1$-forms $\dx$ and $\dy$, which give the components $\dx(\vect{u}) = u_1$ and $\dy(\vect{u}) = u_2$ of a vector $\vect{u}$.
    For vectors $\vect{u}$ and $\vect{v}$,

    $$(\dx \wedge \dy)(\vect{u}, \vect{v}) = \dx(\vect{u}) \, \dy(\vect{v}) - \dx(\vect{v}) \, \dy(\vect{u}) = u_1 v_2 - u_2 v_1.$$

    The value $u_1 v_2 - u_2 v_1$ is the signed area of the parallelogram spanned by $\vect{u}$ and $\vect{v}$.
    The signed area is positive if turning from $\vect{u}$ to $\vect{v}$ is counterclockwise, and negative if it is clockwise.
    For example, $(\dx \wedge \dy)\big((1, 0), (0, 1)\big) = 1$ and $(\dx \wedge \dy)\big((0, 1), (1, 0)\big) = -1$.
---
