---
title: Rotation Matrix
term: rotation matrix
applies_to: matrices
synonyms: [special orthogonal matrix, direction cosine matrix]
levels:
  undergraduate:
    text: |-
      A _rotation matrix_ is a real $n \times n$ matrix $R$ such that

      $$R\trans R = I \quad \text{and} \quad \det R = 1.$$

      That is, $R$ is a rotation matrix if $R\trans = R\invs$ and $\det R = 1$.
    figure:
      widget: rotation
      params:
        axis: [1, -1, 2]
        angle: 70
        show_axis: false
      caption: |-
        An airplane before a rotation $R$ (faint) and after it, with its axes $R \vect{e}_1$, $R \vect{e}_2$, and $R \vect{e}_3$.
#   graduate:
#     text: |-
#       The _special orthogonal group_ $\mathrm{SO}(n)$ is the [group](/dictionary/definitions/group), under matrix multiplication, of real $n \times n$ matrices
# 
#       $$\mathrm{SO}(n) = \setdef{R \in \reals^{n \times n} \suchthat R\trans R = I \text{ and } \det R = 1}.$$
# 
#       A _rotation matrix_ is an element of $\mathrm{SO}(n)$.
properties:
  - |-
    The columns of a rotation matrix are [orthonormal](/dictionary/definitions/orthonormal) and form a right-handed basis.
    When $R$ describes the [orientation](/dictionary/definitions/orientation-rigid-body) of a rigid body, its columns are the axes of the body, written in the reference frame.
  - |-
    The [inverse](/dictionary/definitions/invertible-matrix) of a rotation matrix $R$ is its [transpose](/dictionary/definitions/transpose): $R\invs = R\trans$.
  - |-
    The product of two [rotation](/dictionary/definitions/rotation) matrices is a rotation matrix, and it represents doing one rotation after the other.
    The rotation matrices form the [group](/dictionary/definitions/group) $\mathrm{SO}(n)$.
  - |-
    A $3 \times 3$ rotation matrix has nine entries but describes only three degrees of freedom, because the condition $R\trans R = I$ imposes six equations.


  # TODO: Revise:
  # After rounding errors, such as in the numerical integration of a rotating body, a computed matrix drifts away from satisfying $R\trans R = I$ and must be corrected.
---
