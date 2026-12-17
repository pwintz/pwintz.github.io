---
published: false
title: 'The $3$-form $\dx \wedge \dy \wedge \dz$ on $\reals^3$'
level: undergraduate
is: [
  differential_form,
  wedge_product
]
values:
  wedge_product: '$(\dx \wedge \dy \wedge \dz)(\vect{u}, \vect{v}, \vect{w}) = \det \begin{bmatrix} \vect{u} & \vect{v} & \vect{w} \end{bmatrix}$'
why:
  differential_form: |-
    The $3$-form $\dx \wedge \dy \wedge \dz$ on $\reals^3$ is a differential form, because it assigns to each point the same alternating trilinear function of three vectors $\vect{u}$, $\vect{v}$, and $\vect{w}$.
  wedge_product: |-
    The $3$-form $\dx \wedge \dy \wedge \dz$ on $\reals^3$ is the wedge product of the $1$-forms $\dx$, $\dy$, and $\dz$, which give the components $\dx(\vect{u}) = u_1$, $\dy(\vect{u}) = u_2$, and $\dz(\vect{u}) = u_3$ of a vector $\vect{u}$.
    The wedge product of three $1$-forms is the determinant of the $3 \times 3$ matrix whose $(i, j)$ entry is the $i$th $1$-form applied to the $j$th vector.
    For $\dx$, $\dy$, and $\dz$, the $j$th column of this matrix is the $j$th vector:

    $$(\dx \wedge \dy \wedge \dz)(\vect{u}, \vect{v}, \vect{w}) = \det \begin{bmatrix} \dx(\vect{u}) & \dx(\vect{v}) & \dx(\vect{w}) \\ \dy(\vect{u}) & \dy(\vect{v}) & \dy(\vect{w}) \\ \dz(\vect{u}) & \dz(\vect{v}) & \dz(\vect{w}) \end{bmatrix} = \det \begin{bmatrix} u_1 & v_1 & w_1 \\ u_2 & v_2 & w_2 \\ u_3 & v_3 & w_3 \end{bmatrix}.$$

    This determinant is the signed volume of the parallelepiped spanned by $\vect{u}$, $\vect{v}$, and $\vect{w}$.
    The signed volume is positive if $(\vect{u}, \vect{v}, \vect{w})$ is right-handed, and negative if it is left-handed.
    For example, $(\dx \wedge \dy \wedge \dz)\big((1, 0, 0), (0, 1, 0), (0, 0, 1)\big) = 1$, and swapping the first two vectors gives $-1$.
---
