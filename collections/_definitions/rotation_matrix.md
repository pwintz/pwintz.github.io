---
published: false
title: Rotation Matrix
term: rotation matrix
applies_to: matrices
synonyms: [special orthogonal matrix, direction cosine matrix]
levels:
  undergraduate:
    text: |-
      A _rotation matrix_ is a real $n \times n$ matrix $R$ such that

      $$R\trans R = I \quad \text{and} \quad \det R = 1.$$
    figure:
      widget: rotation
      params:
        axis: [0, 0, 1]
        angle: 90
      caption: |-
        An airplane before a rotation $R$ (faint) and after it, with its axes $R \vect{e}_1$, $R \vect{e}_2$, and $R \vect{e}_3$.
properties:
  - |-
    The columns of a rotation matrix are [orthonormal](/dictionary/definitions/orthonormal) and form a right-handed basis.
    When $R$ describes the [orientation](/dictionary/definitions/orientation-rigid-body) of a rigid body, its columns are the axes of the body, written in the reference frame.
  - |-
    The inverse of a rotation matrix $R$ is its [transpose](/dictionary/definitions/transpose): $R^{-1} = R\trans$.
  - |-
    The product of two [rotation](/dictionary/definitions/rotation) matrices is a rotation matrix, and it represents doing one rotation after the other.
    The rotation matrices form the [group](/dictionary/definitions/group) $\mathrm{SO}(n)$.
  - |-
    A $3 \times 3$ rotation matrix has nine entries but describes only three degrees of freedom, because the condition $R\trans R = I$ imposes six equations.
    After rounding errors, such as in the numerical integration of a rotating body, a computed matrix drifts away from satisfying $R\trans R = I$ and must be corrected.
---
