---
published: false
title: Matrix Power
term: matrix power
applies_to: square matrices
synonyms: ['$A^k$']
levels:
  high-school:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$ and a positive [integer](/dictionary/definitions/integer) $k$.
      The $k$th _power_ of $A$ is the product of $k$ copies of $A$:

      $$A^k = \underbrace{A A \cdots A}_{k \text{ copies}}.$$
  undergraduate:
    text: |-
      Consider an $n \times n$ [matrix](/dictionary/definitions/matrix) $A$ and an [integer](/dictionary/definitions/integer) $k \geq 0$.
      The $k$th _power_ of $A$ is the matrix $A^k$ defined by

      $$A^0 = I \quad \text{and} \quad A^{k + 1} = A A^k,$$

      where $I$ is the $n \times n$ identity matrix.
properties:
  - |-
    For all [integers](/dictionary/definitions/integer) $j, k \geq 0$,

    $$A^j A^k = A^{j + k} \quad \text{and} \quad (A^j)^k = A^{j k}.$$
  - |-
    If $A$ is [invertible](/dictionary/definitions/invertible-matrix), then negative powers are defined by $A^{-k} = (A\invs)^k$, and the equations above hold for all [integers](/dictionary/definitions/integer) $j$ and $k$.
  - |-
    If $A B = B A$, then $(A B)^k = A^k B^k$.
    For matrices that do not commute, this equation can fail.
  - |-
    If $A = P D P\invs$, then $A^k = P D^k P\invs$, and if $D$ is diagonal, then $D^k$ is the diagonal matrix whose entries are the $k$th powers of the entries of $D$.
  - |-
    If $\lambda$ is an [eigenvalue](/dictionary/definitions/eigenvalue) of $A$ with [eigenvector](/dictionary/definitions/eigenvector) $\vect{v}$, then $\lambda^k$ is an eigenvalue of $A^k$ with the same eigenvector:

    $$A^k \vect{v} = \lambda^k \vect{v}.$$
---
The entries of $A^k$ are generally not the $k$th powers of the entries of $A$.
For example, $A^2$ is the product $A A$, not the matrix of squared entries.

In MATLAB, the matrix power is `A^k`, and `A.^k` raises each entry to the $k$th power.
In Python with NumPy, the matrix power is `numpy.linalg.matrix_power(A, k)`, and `A**k` raises each entry to the $k$th power.
