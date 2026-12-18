---
published: false
title: Moore–Penrose Pseudoinverse
term: Moore–Penrose pseudoinverse
applies_to: matrices
synonyms: [pseudoinverse, Moore–Penrose inverse, Moore-Penrose pseudoinverse, '$A^{+}$']
levels:
  undergraduate:
    text: |-
      Consider an $m \times n$ [matrix](/dictionary/definitions/matrix) $A$ with [real](/dictionary/definitions/real-number) entries.
      The _Moore–Penrose pseudoinverse_ of $A$ is the $n \times m$ matrix $A^{+}$ that satisfies the four conditions

      1. $A A^{+} A = A$,
      2. $A^{+} A A^{+} = A^{+}$,
      3. $(A A^{+})\trans = A A^{+}$, and
      4. $(A^{+} A)\trans = A^{+} A$.

      For every matrix $A$, exactly one matrix $A^{+}$ satisfies these conditions.
properties:
  - |-
    If $A$ is [invertible](/dictionary/definitions/invertible-matrix), then $A^{+} = A\invs$.
  - |-
    If the columns of $A$ are [linearly independent](/dictionary/definitions/linearly-independent), then

    $$A^{+} = (A\trans A)\invs A\trans.$$
  - |-
    If the rows of $A$ are [linearly independent](/dictionary/definitions/linearly-independent), then

    $$A^{+} = A\trans (A A\trans)\invs.$$
  - |-
    If $A = U \Sigma V\trans$ is a [singular value decomposition](/dictionary/definitions/singular-value-decomposition), then $A^{+} = V \Sigma^{+} U\trans$, where $\Sigma^{+}$ is the transpose of $\Sigma$ with each nonzero [singular value](/dictionary/definitions/singular-value) $\sigma$ replaced by $1 / \sigma$.
  - |-
    For every vector $\vect{b}$, the vector $A^{+} \vect{b}$ is the [least squares solution](/dictionary/definitions/least-squares-solution) of $A \vect{x} = \vect{b}$ with the smallest [norm](/dictionary/definitions/norm).
  - |-
    The matrix $A A^{+}$ is the [orthogonal projection](/dictionary/definitions/orthogonal-projection) onto the [column space](/dictionary/definitions/column-space) of $A$.
---
### Complex matrices

For a matrix $A$ with [complex](/dictionary/definitions/complex-number) entries, the conditions 3 and 4 use the [conjugate transpose](/dictionary/definitions/conjugate-transpose) instead of the transpose: $(A A^{+})^{\ast} = A A^{+}$ and $(A^{+} A)^{\ast} = A^{+} A$.

### Other generalized inverses

A matrix $G$ that satisfies only the first condition, $A G A = A$, is called a _generalized inverse_ of $A$.
A matrix that is not [invertible](/dictionary/definitions/invertible-matrix) has many generalized [inverses](/dictionary/definitions/inverse-statement), and the other three conditions pick out exactly one of them, the Moore–Penrose pseudoinverse.
"Pseudoinverse" alone usually means the Moore–Penrose pseudoinverse.
