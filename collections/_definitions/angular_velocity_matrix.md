---
published: false
title: Angular Velocity Matrix
term: angular velocity matrix
applies_to: rotating rigid bodies and frames
synonyms: [angular velocity tensor]
levels:
  undergraduate:
    text: |-
      Consider a [rotation matrix](/dictionary/definitions/rotation-matrix) $R(t)$ that gives the [orientation](/dictionary/definitions/orientation-rigid-body) of a rotating frame, or of a rigid body, relative to a fixed frame at each time $t$.
      The _angular velocity matrix_ of the motion is the [skew-symmetric](/dictionary/definitions/skew-symmetric-matrix) $3 \times 3$ matrix

      $$S(t) = \dot{R}(t) R(t)\trans = \begin{bmatrix} 0 & -\omega_z & \omega_y \\ \omega_z & 0 & -\omega_x \\ -\omega_y & \omega_x & 0 \end{bmatrix},$$

      whose entries give the angular [velocity](/dictionary/definitions/velocity) vector $\vect{\omega} = (\omega_x, \omega_y, \omega_z)$ in the fixed frame.
properties:
  - |-
    For every vector $\vect{p}$, $S \vect{p} = \vect{\omega} \times \vect{p}$.
  - |-
    The matrix $\dot{R} R\trans$ is [skew-symmetric](/dictionary/definitions/skew-symmetric-matrix) because differentiating $R R\trans = I$ gives $\dot{R} R\trans + R \dot{R}\trans = 0$.
  - |-
    A point fixed in the rotating frame, at the position $\vect{p}(t) = R(t) \vect{p}_0$, moves with the [velocity](/dictionary/definitions/velocity) $\dot{\vect{p}}(t) = S(t) \vect{p}(t) = \vect{\omega}(t) \times \vect{p}(t)$.
  - |-
    The [orientation](/dictionary/definitions/orientation-rigid-body) evolves by $\dot{R}(t) = S(t) R(t)$.
---
### Body and spatial angular velocities

The matrix $\dot{R} R\trans$ gives the angular [velocity](/dictionary/definitions/velocity) in the fixed frame, called the _spatial_ angular velocity.
The matrix $R\trans \dot{R}$ is also [skew-symmetric](/dictionary/definitions/skew-symmetric-matrix), and it gives the angular velocity in the rotating frame, called the _body_ angular velocity.
The two vectors are related by $\vect{\omega}_{\text{spatial}} = R \, \vect{\omega}_{\text{body}}$.
Gyroscopes attached to a body measure the body angular velocity.

### Notation

The map from $\vect{\omega}$ to $S$ is often written with a hat, $\hat{\vect{\omega}}$, or as $[\vect{\omega}]_{\times}$.
The skew-symmetric $3 \times 3$ matrices form the [Lie algebra](/dictionary/definitions/lie-algebra) $\mathfrak{so}(3)$ of the [special orthogonal group](/dictionary/definitions/special-orthogonal-group) $SO(3)$.
