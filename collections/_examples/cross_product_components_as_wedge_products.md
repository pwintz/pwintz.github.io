---
published: false
title: 'The components of the cross product $\vect{u} \times \vect{v}$ in $\reals^3$ as wedge products of $\dx$, $\dy$, and $\dz$'
level: undergraduate
description: |-
  Consider vectors $\vect{u} = (u_1, u_2, u_3)$ and $\vect{v} = (v_1, v_2, v_3)$ in $\reals^3$.
  The cross product of $\vect{u}$ and $\vect{v}$ is

  $$\vect{u} \times \vect{v} = (u_2 v_3 - u_3 v_2, \ u_3 v_1 - u_1 v_3, \ u_1 v_2 - u_2 v_1).$$
values:
  wedge_product: |-
    $(\vect{u} \times \vect{v})_1 = (\dy \wedge \dz)(\vect{u}, \vect{v})$

    $(\vect{u} \times \vect{v})_2 = (\dz \wedge \dx)(\vect{u}, \vect{v})$

    $(\vect{u} \times \vect{v})_3 = (\dx \wedge \dy)(\vect{u}, \vect{v})$
why:
  wedge_product: |-
    Each component of the cross product $\vect{u} \times \vect{v}$ in $\reals^3$ is a wedge product of two of the $1$-forms $\dx$, $\dy$, and $\dz$, applied to $\vect{u}$ and $\vect{v}$.
    For example, the first component is

    $$(\dy \wedge \dz)(\vect{u}, \vect{v}) = \dy(\vect{u}) \, \dz(\vect{v}) - \dy(\vect{v}) \, \dz(\vect{u}) = u_2 v_3 - u_3 v_2.$$

    The value $(\dy \wedge \dz)(\vect{u}, \vect{v})$ is the signed area of the shadow of the parallelogram spanned by $\vect{u}$ and $\vect{v}$ on the $yz$-plane.
    The other two components are the signed areas of the shadows on the $zx$-plane and the $xy$-plane.
---
