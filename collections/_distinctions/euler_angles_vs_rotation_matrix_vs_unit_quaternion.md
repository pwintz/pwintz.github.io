---
published: false
title: Euler Angles vs. Rotation Matrix vs. Unit Quaternion
kind: siblings
areas: [geometry, physics, control]
summary: >
  [Euler angles](/dictionary/definitions/euler-angles), [rotation matrices](/dictionary/definitions/rotation-matrix), and [unit quaternions](/dictionary/definitions/unit-quaternion) are three ways to write down a rotation of space, or the [orientation](/dictionary/definitions/orientation-rigid-body) of a rigid body.
  Euler angles use three angles of turns about coordinate axes, which are easy to picture but fail to be unique at gimbal lock.
  A rotation matrix uses a $3 \times 3$ matrix with [orthonormal](/dictionary/definitions/orthonormal) columns, which composes by matrix multiplication but has nine entries for three degrees of freedom.
  A unit quaternion uses four numbers with one condition, which composes by [quaternion](/dictionary/definitions/quaternion) multiplication and has no gimbal lock, but each rotation has two unit quaternions, $q$ and $-q$.
terms:
  - euler_angles
  - rotation_matrix
  - unit_quaternion
examples_note: >-
  Each cell is how the representation in that column writes the rotation in that row.
examples:
  - example: no_rotation
  - example: a_rotation_by_90_degrees_about_the_z_axis
  - example: a_rotation_by_90_degrees_about_the_y_axis
    why: >-
      A rotation by $90^\circ$ about the $y$-axis is the gimbal lock of the $z$-$y$-$x$ Euler angles, so only the difference of the yaw and the roll is determined.
      The rotation matrix and the unit quaternion of the rotation are as easy to write as for every other rotation.
see_also:
  - rotation_vs_orientation
  - complex_number_vs_quaternion
---
## Notes

- Each representation describes a [rotation](/dictionary/definitions/rotation), and so it also describes an orientation, which is the rotation from a reference frame to the body.
- Converting between the representations is routine: a unit quaternion $q = a + b \, \mathbf{i} + c \, \mathbf{j} + d \, \mathbf{k}$ gives the [rotation matrix](/dictionary/definitions/rotation-matrix)

  $$R = \begin{bmatrix} 1 - 2(c^2 + d^2) & 2(bc - ad) & 2(bd + ac) \\ 2(bc + ad) & 1 - 2(b^2 + d^2) & 2(cd - ab) \\ 2(bd - ac) & 2(cd + ab) & 1 - 2(b^2 + c^2) \end{bmatrix}.$$
- Spacecraft and drone software usually stores [orientations](/dictionary/definitions/orientation-rigid-body) as [unit quaternions](/dictionary/definitions/unit-quaternion), and shows them to people as [Euler angles](/dictionary/definitions/euler-angles).
