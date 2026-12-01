---
title: Representations of Orientation and Rotation
kind: siblings
areas: [geometry, physics, control]
summary: >
  [Euler angles](/dictionary/definitions/euler-angles), [axis–angle representations](/dictionary/definitions/axis-angle-representation), [rotation matrices](/dictionary/definitions/rotation-matrix), and [unit quaternions](/dictionary/definitions/unit-quaternion) are four ways to write down a [rotation](/dictionary/definitions/rotation) or the [orientation](/dictionary/definitions/orientation-rigid-body) of a rigid body in three-dimensional space.
  Euler angles use three angles of turns about coordinate axes, which are easy to picture but fail to be unique at gimbal lock.
  An axis–angle representation uses a [unit vector](/dictionary/definitions/unit-vector) along the axis of the rotation and the angle turned about it, which is easy to picture but composes by no simple formula.
  A rotation matrix uses a $3 \times 3$ matrix with [orthonormal](/dictionary/definitions/orthonormal) columns, which composes by matrix multiplication but has nine entries for three degrees of freedom.
  A unit quaternion uses four numbers with one condition, which composes by [quaternion](/dictionary/definitions/quaternion) multiplication and has no gimbal lock, but each rotation has two unit quaternions, $q$ and $-q$.
terms:
  - euler_angles
  - axis_angle_representation
  - rotation_matrix
  - unit_quaternion
examples_note: >-
  Each row of an example is how one representation writes the rotation in the example's title.
examples:
  - example: identity_rotation
  - example: a_rotation_by_90_degrees_about_the_z_axis
  - example: a_rotation_by_90_degrees_about_the_y_axis
    why: >-
      A rotation by $90^\circ$ about the $y$-axis is the gimbal lock of the $z$-$y$-$x$ Euler angles, so only the difference of the yaw and the roll is determined.
      The axis–angle representation, the rotation matrix, and the unit quaternion of the rotation are as easy to write as for every other rotation.
see_also:
  - rotation_vs_orientation
  - complex_number_vs_quaternion
---
## Notes

- Each representation describes a [rotation](/dictionary/definitions/rotation), and so it also describes an orientation, which is the rotation from a reference frame to the body.
- Converting between the representations is routine: a unit quaternion $q = a + b \, \mathbf{i} + c \, \mathbf{j} + d \, \mathbf{k}$ gives the [rotation matrix](/dictionary/definitions/rotation-matrix)

  $$R = \begin{bmatrix} 1 - 2(c^2 + d^2) & 2(bc - ad) & 2(bd + ac) \\ 2(bc + ad) & 1 - 2(b^2 + d^2) & 2(cd - ab) \\ 2(bd - ac) & 2(cd + ab) & 1 - 2(b^2 + c^2) \end{bmatrix}.$$
- _Rodrigues' formula_ turns an [axis–angle representation](/dictionary/definitions/axis-angle-representation) $(\vect{u}, \theta)$, where $\vect{u} = (u_1, u_2, u_3)$, into the [rotation matrix](/dictionary/definitions/rotation-matrix)

  $$R = I + (\sin \theta) K + (1 - \cos \theta) K^2,$$

  where $K$ is the [skew-symmetric matrix](/dictionary/definitions/skew-symmetric-matrix)

  $$K = \begin{bmatrix} 0 & -u_3 & u_2 \\ u_3 & 0 & -u_1 \\ -u_2 & u_1 & 0 \end{bmatrix},$$

  which satisfies $K \vect{v} = \vect{u} \times \vect{v}$ for every vector $\vect{v}$.
- Spacecraft and drone software usually stores [orientations](/dictionary/definitions/orientation-rigid-body) as [unit quaternions](/dictionary/definitions/unit-quaternion), and shows them to people as [Euler angles](/dictionary/definitions/euler-angles).
