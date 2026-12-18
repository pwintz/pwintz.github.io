---
published: false
title: Special Orthogonal Group
term: special orthogonal group
applies_to: groups of matrices
synonyms: ['$SO(n)$', rotation group]
levels:
  undergraduate:
    text: |-
      The _special orthogonal group_ $SO(n)$ is the [group](/dictionary/definitions/group), under matrix multiplication, of the $n \times n$ real matrices $R$ such that

      $$R\trans R = I \quad \text{and} \quad \det R = 1.$$

      In words, $SO(n)$ consists of the [orthogonal matrices](/dictionary/definitions/orthogonal-matrix) with [determinant](/dictionary/definitions/determinant) $1$, which are the [rotation matrices](/dictionary/definitions/rotation-matrix) of $\reals^n$.
    figure:
      widget: rotation
      params:
        axis: [1, 1, 1]
        angle: 120
      alt: "An airplane turned by a rotation matrix R in SO(3), the turn by 120 degrees about the axis through (1, 1, 1), with the airplane's axes R e_1, R e_2, and R e_3, the columns of R. The rotation carries each coordinate axis to the next. The view can be turned by dragging."
properties:
  - |-
    Every matrix in $SO(n)$ preserves lengths, angles, and orientation.
  - |-
    $SO(n)$ is a [compact](/dictionary/definitions/compact), connected [Lie group](/dictionary/definitions/manifold) of dimension $n(n - 1)/2$.
  - |-
    $SO(2)$ is [commutative](/dictionary/definitions/commutative), and $SO(n)$ is not commutative for $n \geq 3$.
  - |-
    Every matrix in $SO(3)$ is a [rotation](/dictionary/definitions/rotation) by some angle about some axis (Euler's rotation theorem).
---
### Orthogonal and special orthogonal

The _orthogonal group_ $O(n)$ contains all orthogonal matrices, whose [determinants](/dictionary/definitions/determinant) are $1$ or $-1$.
Those with determinant $-1$ include reflections, which reverse orientation, so "special" picks out the [rotations](/dictionary/definitions/rotation).

### Rotations as a manifold

$SO(3)$ is the configuration space of a rigid body that can turn but not move, such as a satellite's attitude.
It is a three-dimensional [manifold](/dictionary/definitions/manifold) that is not [homeomorphic](/dictionary/definitions/homeomorphism) to $\reals^3$, which is why every set of three angles, such as [Euler angles](/dictionary/definitions/euler-angles), has singular orientations.
Its [Lie algebra](/dictionary/definitions/lie-algebra) $\mathfrak{so}(3)$ is the set of [skew-symmetric](/dictionary/definitions/skew-symmetric-matrix) $3 \times 3$ matrices, which includes the [angular velocity matrices](/dictionary/definitions/angular-velocity-matrix).
