---
title: Singular Matrix vs. Defective Matrix
kind: siblings
areas: [linear-algebra]
summary: >
  "Singular" and "defective" each say that a set of vectors made from an $n \times n$ matrix $A$ does not span the whole space, but the two words look at different sets of vectors.
  A [singular](/dictionary/definitions/singular-matrix) matrix has columns that do not span $\reals^n$, so $A$ sends some nonzero vector $\vect{x}$ to $\vect{0}$ and has no inverse.
  A [defective](/dictionary/definitions/defective-matrix) matrix has [eigenvectors](/dictionary/definitions/eigenvector) that do not span $\complexes^n$, so $A$ has no [basis](/dictionary/definitions/vector-basis) of eigenvectors and is not diagonalizable.
  The two properties are independent of each other: a matrix can be singular, defective, both, or neither.
terms:
  - singular_matrix
  - defective_matrix
examples:
  - example: matrix_2_1_4_3
  - example: begin_bmatrix_1_2_2_4_end_bmatrix
  - example: matrix_jordan_block
  - example: nilpotent_0_1_0_0
  - example: zero_2_by_2
    why: >-
      The $2 \times 2$ zero matrix is as singular as a matrix can be, but the zero matrix is not defective, because the zero matrix is already diagonal.
see_also:
  - types_of_square_matrices
  - singular_value_vs_eigenvalue
---
## Notes

### Columns versus eigenvectors

The columns of $A$ span $\reals^n$ exactly when $A \vect{x} = \vect{b}$ has a solution for every $\vect{b}$, which is the question of whether $A$ is invertible.
The [eigenvectors](/dictionary/definitions/eigenvector) of $A$ span $\complexes^n$ exactly when $A$ acts on some basis by stretching each basis vector, which is the question of whether $A$ is diagonalizable.
[Invertibility](/dictionary/definitions/invertible-matrix) is about solving equations with $A$, and diagonalizability is about how $A$ acts when it is applied over and over, as in $A^k$ or $e^{t A}$.

### Where the two meet: the eigenvalue $0$

A matrix $A$ is singular if and only if $0$ is an [eigenvalue](/dictionary/definitions/eigenvalue) of $A$, and the eigenvectors for $0$ are the nonzero vectors of the [null space](/dictionary/definitions/kernel) of $A$.
So "singular" is a statement about the single eigenvalue $0$: its [geometric multiplicity](/dictionary/definitions/geometric-multiplicity) is at least $1$.
"[Defective](/dictionary/definitions/defective-matrix)" is a statement about the gap between the geometric and [algebraic multiplicity](/dictionary/definitions/algebraic-multiplicity) of some eigenvalue, which can be $0$ or a nonzero number.
For the matrix $$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},$$ the gap is at the eigenvalue $0$, so the matrix is both singular and defective.

### Neither property implies the other

The matrix $$\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$ is invertible but defective, because its only eigenvalue is $1$, with algebraic multiplicity $2$ and geometric multiplicity $1$.
The matrix $$\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$$ is singular but not defective, because its two eigenvalues, $0$ and $5$, are distinct.

### Real matrices and complex eigenvectors

Whether a real matrix is singular does not depend on whether it is viewed as a real or a complex matrix.
Whether it is defective is decided by its complex eigenvectors.
The [rotation](/dictionary/definitions/rotation) $$\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$$ has no real eigenvectors, but it is not defective, because its complex eigenvectors $(1, -i)$ and $(1, i)$ span $\complexes^2$.

### Both properties are fragile

A small change to the entries of a singular matrix generally makes the [determinant](/dictionary/definitions/determinant) nonzero, and a small change to the entries of a defective matrix generally splits its repeated eigenvalue into distinct eigenvalues.
So a matrix whose entries are chosen at random is, with [probability](/dictionary/definitions/probability) $1$, neither singular nor defective, but matrices that come from structured problems, such as the matrix $$\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$$ of the double integrator $\dot{x}_1 = x_2$, $\dot{x}_2 = u$, are often both.
