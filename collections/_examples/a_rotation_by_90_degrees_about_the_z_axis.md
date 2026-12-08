---
title: 'The rotation of space by $90^\circ$ about the $z$-axis, counterclockwise when viewed from the positive $z$-axis'
level: undergraduate
values:
  euler_angles: 'Yaw $\psi = 90^\circ$, pitch $\theta = 0^\circ$, roll $\phi = 0^\circ$'
  axis_angle_representation: '$(\vect{u}, \theta) = ((0, 0, 1), 90^\circ)$ or $((0, 0, -1), -90^\circ)$'
  rotation_matrix: '$$R = \begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$'
  unit_quaternion: '$q = \pm \frac{\sqrt{2}}{2} (1 + \mathbf{k})$'
why:
  euler_angles: >-
    The $z$-$y$-$x$ Euler angles of the rotation by $90^\circ$ about the $z$-axis are a yaw of $90^\circ$ and no pitch or roll, because the yaw is the turn about the $z$-axis.
  axis_angle_representation: >-
    The axis–angle representations of the rotation by $90^\circ$ about the $z$-axis are the axis $\vect{u} = (0, 0, 1)$ with the angle $90^\circ$, and the opposite axis $(0, 0, -1)$ with the opposite angle $-90^\circ$, because turning clockwise about $-\vect{u}$ is turning counterclockwise about $\vect{u}$.
  rotation_matrix: >-
    The rotation matrix of the rotation by $90^\circ$ about the $z$-axis has the images of the coordinate axes as its columns: the $x$-axis turns to the $y$-axis, the $y$-axis turns to the negative $x$-axis, and the $z$-axis stays fixed.
  unit_quaternion: >-
    The unit quaternions of the rotation by $90^\circ$ about the $z$-axis are $\pm(\cos 45^\circ + \mathbf{k} \sin 45^\circ) = \pm \frac{\sqrt{2}}{2}(1 + \mathbf{k})$, using half of the angle and the axis $\mathbf{k}$.
figure:
  widget: rotation
  params:
    axis: [0, 0, 1]
    angle: 90
  caption: |-
    An airplane before the rotation (faint) and after it, with its axes $R \vect{e}_1$, $R \vect{e}_2$, and $R \vect{e}_3$ and the axis of rotation $\vect{u}$ (dashed).
    Drag to turn the view.
  alt: "An airplane rotated a quarter turn about the vertical z-axis, so that its nose points along the y-axis, and its starting position, with its nose along the x-axis."
---
