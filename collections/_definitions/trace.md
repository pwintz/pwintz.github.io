---
title: Trace
term: trace
applies_to: square matrices
levels:
  high-school:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$, such as

      $$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}.$$

      The _trace_ of $A$ is the sum of the entries of $A$ on the diagonal from the top-left corner to the bottom-right corner.
      For the matrix above, the diagonal entries are $1$, $5$, and $9$, so

      $$\trace{A} = 1 + 5 + 9 = 15.$$
  undergraduate:
    text: |-
      Consider an $n \times n$ [matrix](/dictionary/definitions/matrix) $A = [a_{ij}]$.
      The _trace_ of $A$ is the sum of its diagonal entries:

      $$\trace{A} = a_{11} + a_{22} + \dots + a_{nn}.$$
properties:
  - |-
    The trace of $A$ is the sum of its [eigenvalues](/dictionary/definitions/eigenvalue), counted with multiplicity.
  - |-
    $\traceOf{A B} = \traceOf{B A}$, even though $A B \neq B A$ in general.
---
