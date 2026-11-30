---
published: false
title: 'The rotation of space by $90^\circ$ about the $z$-axis, counterclockwise when viewed from the positive $z$-axis'
level: undergraduate
values:
  euler_angles: 'Yaw $\psi = 90^\circ$, pitch $\theta = 0^\circ$, roll $\phi = 0^\circ$'
  rotation_matrix: '$$R = \begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$'
  unit_quaternion: '$q = \pm \frac{\sqrt{2}}{2} (1 + \mathbf{k})$'
why:
  euler_angles: >-
    The $z$-$y$-$x$ Euler angles of the rotation by $90^\circ$ about the $z$-axis are a yaw of $90^\circ$ and no pitch or roll, because the yaw is the turn about the $z$-axis.
  rotation_matrix: >-
    The rotation matrix of the rotation by $90^\circ$ about the $z$-axis has the images of the coordinate axes as its columns: the $x$-axis turns to the $y$-axis, the $y$-axis turns to the negative $x$-axis, and the $z$-axis stays fixed.
  unit_quaternion: >-
    The unit quaternions of the rotation by $90^\circ$ about the $z$-axis are $\pm(\cos 45^\circ + \mathbf{k} \sin 45^\circ) = \pm \frac{\sqrt{2}}{2}(1 + \mathbf{k})$, using half of the angle and the axis $\mathbf{k}$.
---
