---
published: false
title: 'The rotation of space by $90^\circ$ about the $y$-axis, counterclockwise when viewed from the positive $y$-axis'
level: undergraduate
description: >-
  For an airplane whose $y$-axis points out of its right wing, this rotation pitches the nose straight up or down.
values:
  euler_angles: 'Pitch $\theta = 90^\circ$, with every yaw $\psi$ and roll $\phi$ such that $\phi = \psi$'
  rotation_matrix: '$$R = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix}$$'
  unit_quaternion: '$q = \pm \frac{\sqrt{2}}{2} (1 + \mathbf{j})$'
why:
  euler_angles: |-
    The $z$-$y$-$x$ Euler angles of the rotation by $90^\circ$ about the $y$-axis have the pitch $\theta = 90^\circ$, but the yaw and the roll are not unique (gimbal lock).
    With $\theta = 90^\circ$, the product $R_z(\psi) R_y(90^\circ) R_x(\phi)$ depends only on $\phi - \psi$, because the roll axis has been turned onto the yaw axis.
    So every pair of angles such that $\phi = \psi$, such as $\psi = \phi = 0^\circ$ or $\psi = \phi = 30^\circ$, gives this rotation.
  rotation_matrix: >-
    The rotation matrix of the rotation by $90^\circ$ about the $y$-axis has the images of the coordinate axes as its columns: the $x$-axis turns to the negative $z$-axis, the $y$-axis stays fixed, and the $z$-axis turns to the $x$-axis.
  unit_quaternion: >-
    The unit quaternions of the rotation by $90^\circ$ about the $y$-axis are $\pm(\cos 45^\circ + \mathbf{j} \sin 45^\circ) = \pm \frac{\sqrt{2}}{2}(1 + \mathbf{j})$, using half of the angle and the axis $\mathbf{j}$.
---
