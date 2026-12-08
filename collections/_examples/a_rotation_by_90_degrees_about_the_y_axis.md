---
title: 'The rotation of space by $90^\circ$ about the $y$-axis, counterclockwise when viewed from the positive $y$-axis'
level: undergraduate
description: >-
  For an airplane whose $x$-axis points out of its nose, $y$-axis out of its left wing, and $z$-axis up, as in the figure, this rotation pitches the nose straight down.
values:
  euler_angles: 'Pitch $\theta = 90^\circ$, with every yaw $\psi$ and roll $\phi$ such that $\phi = \psi$'
  axis_angle_representation: '$(\vect{u}, \theta) = ((0, 1, 0), 90^\circ)$ or $((0, -1, 0), -90^\circ)$'
  rotation_matrix: '$$R = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix}$$'
  unit_quaternion: '$q = \pm \frac{\sqrt{2}}{2} (1 + \mathbf{j})$'
why:
  euler_angles: |-
    The $z$-$y$-$x$ Euler angles of the rotation by $90^\circ$ about the $y$-axis have the pitch $\theta = 90^\circ$, but the yaw and the roll are not unique (gimbal lock).
    With $\theta = 90^\circ$, the product $R_z(\psi) R_y(90^\circ) R_x(\phi)$ depends only on $\phi - \psi$, because the roll axis has been turned onto the yaw axis.
    So every pair of angles such that $\phi = \psi$, such as $\psi = \phi = 0^\circ$ or $\psi = \phi = 30^\circ$, gives this rotation.
  axis_angle_representation: >-
    The axis–angle representations of the rotation by $90^\circ$ about the $y$-axis are the axis $\vect{u} = (0, 1, 0)$ with the angle $90^\circ$, and the opposite axis $(0, -1, 0)$ with the opposite angle $-90^\circ$, because turning clockwise about $-\vect{u}$ is turning counterclockwise about $\vect{u}$.
  rotation_matrix: >-
    The rotation matrix of the rotation by $90^\circ$ about the $y$-axis has the images of the coordinate axes as its columns: the $x$-axis turns to the negative $z$-axis, the $y$-axis stays fixed, and the $z$-axis turns to the $x$-axis.
  unit_quaternion: >-
    The unit quaternions of the rotation by $90^\circ$ about the $y$-axis are $\pm(\cos 45^\circ + \mathbf{j} \sin 45^\circ) = \pm \frac{\sqrt{2}}{2}(1 + \mathbf{j})$, using half of the angle and the axis $\mathbf{j}$.
figure:
  widget: rotation
  params:
    axis: [0, 1, 0]
    angle: 90
    gimbal: true
  caption: |-
    An airplane before the rotation (faint) and after it, with its axes $R \vect{e}_1$, $R \vect{e}_2$, and $R \vect{e}_3$, the axis of rotation $\vect{u}$ (dashed), and the rings of a $z$-$y$-$x$ gimbal.
    Drag to turn the view.
  alt: "An airplane rotated a quarter turn about the y-axis, so that its nose points straight down, inside the three rings of a gimbal, two of which lie in the same plane."
---
