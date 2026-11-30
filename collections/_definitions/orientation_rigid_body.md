---
title: Orientation of a Rigid Body
term: orientation (of a rigid body)
applies_to: rigid bodies
synonyms: [attitude]
levels:
  elementary:
    text: |-
      The _orientation_ of an object is the way that the object is turned: which way the object faces and whether the object is tilted or upside down.
  high-school:
    text: |-
      Consider a rigid object, such as an airplane, and a fixed set of reference directions, such as north, east, and down.
      The _orientation_ of the object is how the object is turned relative to the reference directions, often described by three [angles](/dictionary/definitions/angular-measure): yaw, pitch, and roll.
  undergraduate:
    text: |-
      Consider a rigid body in $\reals^3$, an [orthonormal](/dictionary/definitions/orthonormal) reference frame $\vect{e}_1, \vect{e}_2, \vect{e}_3$, and an orthonormal frame $\vect{b}_1, \vect{b}_2, \vect{b}_3$ attached to the body, both right-handed.
      The _orientation_ of the body is the [rotation](/dictionary/definitions/rotation) matrix $R$ such that

      $$\vect{b}_i = R \vect{e}_i \quad \text{for } i = 1, 2, 3.$$
  graduate:
    context: Lie groups
    text: |-
      Consider a rigid body in $\reals^3$ and a right-handed [orthonormal](/dictionary/definitions/orthonormal) reference frame.
      The _orientation_ of the body is the [rotation](/dictionary/definitions/rotation) $R$ that turns the reference frame onto a frame attached to the body, as an element of the special orthogonal group

      $$\mathrm{SO}(3) = \setdef{R \in \reals^{3 \times 3} \suchthat R\trans R = I \text{ and } \det R = 1}.$$

      The set of orientations of the body is the [manifold](/dictionary/definitions/manifold) $\mathrm{SO}(3)$, which has dimension $3$.
properties:
  - |-
    An orientation is a state, and a [rotation](/dictionary/definitions/rotation) is a change from one orientation to another.
    Because each orientation is described by the rotation from the reference frame to the body frame, the same matrix $R$ is called both the orientation of the body and a rotation.
  - |-
    The columns of $R$ are the body axes $\vect{b}_1, \vect{b}_2, \vect{b}_3$, written in the coordinates of the reference frame.
  - |-
    An orientation can be represented by a [rotation](/dictionary/definitions/rotation) matrix, by three Euler [angles](/dictionary/definitions/angular-measure) (such as yaw, pitch, and roll), by an axis and an angle, or by a unit quaternion.
  - |-
    The orientation and the position of a rigid body together form its pose.
  - |-
    In aerospace, the orientation of an aircraft or a spacecraft is called its _attitude_.
    Attitude determination estimates the attitude from sensors, and attitude control changes it.
  - |-
    Pilots often use "attitude" for the pitch and roll alone, relative to the horizon, as shown on an attitude indicator, and treat the [heading](/dictionary/definitions/heading) separately.
  - |-
    Yaw, pitch, and roll describe every orientation, but at a pitch of $\pm 90^\circ$ the yaw and roll turn about the same axis, so they are not determined separately (gimbal lock).
    So spacecraft orientation is often represented by a unit quaternion or a [rotation](/dictionary/definitions/rotation) matrix.
---

"Orientation" is also used in several other contexts. An orientation of a [vector space](/dictionary/definitions/vector-space) is a choice of handedness: a class of ordered bases, where two bases are in the same class if the matrix that changes one into the other has a positive [determinant](/dictionary/definitions/determinant).
An orientation of a graph is a choice of direction for each edge.

### Orientations and rotations, like points and vectors

An orientation is like a point, and a rotation is like a vector.
Two points cannot be added, but a vector can be added to a point to get another point, and the difference of two points is a vector.
In the same way, two orientations cannot be combined, but a rotation can be applied to an orientation to get another orientation, and the change from one orientation to another is a rotation.
Choosing a reference frame is like choosing an origin: it lets each orientation be named by a rotation, the rotation from the reference frame, just as each point can be named by a vector from the origin.

The [3D rotation representations](/tools/rotation_representations/) tool shows an orientation written as Euler angles, an axis and an angle, a unit quaternion, and a rotation matrix.