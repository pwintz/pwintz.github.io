---
published: false
title: 'Placing the poles of $G(s) = s/(s^2 + 4)$ at $-2 \pm 2 i$ with state feedback'
level: undergraduate
description: >-
  The undamped system $G(s) = s/(s^2 + 4)$, in controllable canonical form, with the state feedback $u = -K \vect{x}$.
detail: |-
  $$\dot{\vect{x}} = \begin{bmatrix} 0 & -4 \\ 1 & 0 \end{bmatrix} \vect{x} + \begin{bmatrix} 1 \\ 0 \end{bmatrix} u, \qquad y = \begin{bmatrix} 1 & 0 \end{bmatrix} \vect{x}.$$
values:
  pole_placement: '$K = \begin{bmatrix} 4 & 4 \end{bmatrix}$'
is: [
  pole_placement,
  state_feedback
]
why:
  pole_placement: |-
    Placing the poles of $G(s) = s/(s^2 + 4)$ at $-2 \pm 2 i$ needs the gain $K = \begin{bmatrix} 4 & 4 \end{bmatrix}$.
    The open-loop characteristic polynomial is $s^2 + 0 s + 4$, and the desired one is $(s + 2)^2 + 4 = s^2 + 4 s + 8$, so in controllable canonical form $K = \begin{bmatrix} 4 - 0 & 8 - 4 \end{bmatrix}$.
    As a check, the closed-loop matrix

    $$A - B K = \begin{bmatrix} -4 & -8 \\ 1 & 0 \end{bmatrix}$$

    has the characteristic polynomial $s^2 + 4 s + 8$.
  state_feedback: >-
    The pole-placing input $u = -K \vect{x}$ for $G(s) = s/(s^2 + 4)$ is state feedback, because it is computed from the whole state $\vect{x}$, not only from the output $y$.
---
