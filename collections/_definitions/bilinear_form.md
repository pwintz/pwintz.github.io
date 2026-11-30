---
title: Bilinear Form
term: bilinear form
applies_to: vector spaces
levels:
  undergraduate:
    text: |-
      Consider a [vector space](/dictionary/definitions/vector-space) $V$.
      The function $B : V \times V \to \reals$  is a _bilinear form_ on $V$ if $B$ is linear in each argument when the other is held fixed.
      It need not be symmetric or positive.
properties:
  - |-
    Consider an $n$-dimensional vector space $V$ with a basis $\vect{v}_1, \dots, \vect{v}_n$.
    Every bilinear form $B$ on $V$ has the form

    $$B(\vect{x}, \vect{y}) = [\vect{x}]\trans A \, [\vect{y}],$$

    where $[\vect{x}]$ and $[\vect{y}]$ are the [coordinate vectors](/dictionary/definitions/coordinate-vector) of $\vect{x}$ and $\vect{y}$ with respect to the basis, for a unique [matrix](/dictionary/definitions/matrix) $A$, whose entries are $a_{ij} = B(\vect{v}_i, \vect{v}_j)$.
    The form $B$ is symmetric if and only if $A$ is symmetric.
  - |-
    For $V = \reals^n$ with the standard basis, the coordinate vectors are the vectors themselves, so $B(\vect{x}, \vect{y}) = \vect{x}\trans A \vect{y}$.
  - |-
    Changing the basis with the change-of-basis matrix $P$ changes the matrix of a bilinear form from $A$ to $P\trans A P$, which is [congruent](/dictionary/definitions/congruent-matrices) to $A$.
---
