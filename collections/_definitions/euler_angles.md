---
title: Euler Angles
term: Euler angles
applies_to: orientations of rigid bodies
synonyms: ['yaw, pitch, and roll']
levels:
  high-school:
    text: |-
      Consider a rigid object, such as an airplane, and a fixed set of reference directions, such as north, east, and down.
      The _Euler angles_ of the object are three angles that describe the [orientation](/dictionary/definitions/orientation-rigid-body) of the object as three turns, made one after another, each about one axis.
      
      For an airplane, the turns are usually applied in the following order

      1.  the yaw (turning the nose left or right)
      2. pitch (tilting the nose up or down)
      3. roll (tilting the wings).
    figure:
      widget: rotation
      params:
        euler: [40, 25, 30]
        gimbal: true
      caption: |-
        An airplane turned by the rotation with the yaw $40^{\circ}$, the pitch $25^{\circ}$, and the roll $30^{\circ}$, inside the rings of a gimbal for the three angles.
  undergraduate:
    text: |-
      Consider a rigid body whose [orientation](/dictionary/definitions/orientation-rigid-body) is given by a [rotation matrix](/dictionary/definitions/rotation-matrix) $R$.
      The _Euler angles_ $(\psi, \theta, \phi)$ of the body, in the $z$-$y$-$x$ convention, are the angles such that

      $$R = R_z(\psi) \, R_y(\theta) \, R_x(\phi),$$

      where $R_z(\psi)$, $R_y(\theta)$, and $R_x(\phi)$ are the [rotations](/dictionary/definitions/rotation) by $\psi$, $\theta$, and $\phi$ about the $z$-, $y$-, and $x$-axes, and $-\pi < \psi \leq \pi$, $-\pi/2 \leq \theta \leq \pi/2$, and $-\pi < \phi \leq \pi$.
      The angles $\psi$, $\theta$, and $\phi$ are called the _yaw_, the _pitch_, and the _roll_.
    figure:
      widget: rotation
      params:
        euler: [40, 25, 30]
        gimbal: true
      caption: |-
        An airplane turned by the rotation with the yaw $40^{\circ}$, the pitch $25^{\circ}$, and the roll $30^{\circ}$, inside the rings of a gimbal for the three angles.
properties:
  - |-
    Euler angles describe an [orientation](/dictionary/definitions/orientation-rigid-body) with three numbers, which is the fewest possible.
  - |-
    At a pitch of $\theta = \pm \pi/2$, the yaw and the roll turn about the same axis, so only their sum or difference is determined (gimbal lock).
    Near gimbal lock, small changes of [orientation](/dictionary/definitions/orientation-rigid-body) can need large changes of the yaw and the roll.
  - |-
    Composing two [rotations](/dictionary/definitions/rotation) given by Euler angles has no simple formula in the angles; the rotation matrices or [quaternions](/dictionary/definitions/quaternion) are multiplied instead.
---
There are twelve conventions for Euler angles, one for each order of axes in which consecutive axes differ.
The six that use three different axes, such as $z$-$y$-$x$, are also called _Tait–Bryan angles_, and the six that repeat the first axis, such as $z$-$x$-$z$, are the _proper Euler angles_.
Conventions also differ in whether each turn is about an axis fixed in space or an axis of the turning body.
