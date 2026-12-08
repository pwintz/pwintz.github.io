---
title: 'The identity rotation of space, which leaves every point where it is'
level: undergraduate
values:
  euler_angles: 'Yaw $\psi = 0^\circ$, pitch $\theta = 0^\circ$, roll $\phi = 0^\circ$'
  axis_angle_representation: 'Angle $\theta = 0^\circ$, with every unit vector $\vect{u}$'
  rotation_matrix: '$R = I$'
  unit_quaternion: '$q = 1$ or $q = -1$'
why:
  euler_angles: >-
    The Euler angles of the identity rotation are all $0^\circ$, because no turns are needed.
  axis_angle_representation: >-
    The axis–angle representations of the identity rotation have the angle $\theta = 0^\circ$, and every unit vector $\vect{u}$ is an axis, because turning by $0^\circ$ about every axis leaves every point where it is.
  rotation_matrix: >-
    The rotation matrix of the identity rotation is the identity matrix $I$, because $I \vect{v} = \vect{v}$ for every vector $\vect{v}$.
  unit_quaternion: >-
    The unit quaternions of the identity rotation are $1$ and $-1$, which are the rotations by $0^\circ$ and by $360^\circ$, because $\cos 0^\circ = 1$ and $\cos 180^\circ = -1$ in $q = \cos(\theta / 2) + \sin(\theta / 2)(u_1 \mathbf{i} + u_2 \mathbf{j} + u_3 \mathbf{k})$.
figure:
  widget: rotation
  params:
    angle: 0
  caption: |-
    An airplane with its axes $R \vect{e}_1$, $R \vect{e}_2$, and $R \vect{e}_3$ for $R = I$.
    Drag to turn the view.
  alt: "An airplane at the origin with its nose along the x-axis, its left wing along the y-axis, and its tail fin up along the z-axis."
---
