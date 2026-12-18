---
published: false
title: Generalized Eigenvector
term: generalized eigenvector
applies_to: square matrices and linear maps
levels:
  undergraduate:
    text: |-
      Consider a square [matrix](/dictionary/definitions/matrix) $A$ and an [eigenvalue](/dictionary/definitions/eigenvalue) $\lambda$ of $A$.
      A _generalized eigenvector_ of $A$ for $\lambda$ is a nonzero [vector](/dictionary/definitions/vector) $\vect{v}$ such that

      $$(A - \lambda I)^k \vect{v} = \vect{0}$$

      for some positive [integer](/dictionary/definitions/integer) $k$.
      The smallest such $k$ is called the _rank_ of $\vect{v}$.
properties:
  - |-
    Every [eigenvector](/dictionary/definitions/eigenvector) is a generalized eigenvector of rank $1$.
  - |-
    If $\vect{v}$ is a generalized eigenvector of rank $k$, then $(A - \lambda I)^{k - 1} \vect{v}$ is an [eigenvector](/dictionary/definitions/eigenvector) for $\lambda$.
  - |-
    The generalized eigenvectors for $\lambda$, together with $\vect{0}$, form the _generalized eigenspace_ $\nullspaceOf{(A - \lambda I)^m}$, where $m$ is the [algebraic multiplicity](/dictionary/definitions/algebraic-multiplicity) of $\lambda$.
  - |-
    The [dimension](/dictionary/definitions/dimension-vector-space) of the generalized eigenspace of $\lambda$ is the [algebraic multiplicity](/dictionary/definitions/algebraic-multiplicity) of $\lambda$.
  - |-
    For every $n \times n$ matrix $A$, there is a [basis](/dictionary/definitions/vector-basis) of $\complexes^n$ made of generalized eigenvectors of $A$.
---
### Jordan chains

A generalized eigenvector $\vect{v}$ of rank $k$ generates the _Jordan chain_

$$\vect{v}, \ (A - \lambda I) \vect{v}, \ (A - \lambda I)^2 \vect{v}, \ \dots, \ (A - \lambda I)^{k - 1} \vect{v},$$

whose vectors are [linearly independent](/dictionary/definitions/linearly-independent) and whose last vector is an [eigenvector](/dictionary/definitions/eigenvector).
Jordan chains, written in reverse order, are the columns of the matrix $P$ in the [Jordan normal form](/dictionary/definitions/jordan-normal-form) $A = P J P\invs$.

### Generalized eigenvectors and linear systems

Generalized eigenvectors give the solutions of the [linear system](/dictionary/definitions/linear-system) $\dot{\vect{x}} = A \vect{x}$ when $A$ is [defective](/dictionary/definitions/defective-matrix).
If $\vect{v}$ is a generalized eigenvector of rank $k$ for $\lambda$, then the series for the [matrix exponential](/dictionary/definitions/matrix-exponential) stops after $k$ terms:

$$e^{A t} \vect{v} = e^{\lambda t} \sum_{i = 0}^{k - 1} \frac{t^i}{i!} (A - \lambda I)^i \vect{v}.$$

The powers $t^i$ are the source of the terms such as $t e^{\lambda t}$ in solutions of linear systems with repeated [eigenvalues](/dictionary/definitions/eigenvalue).

### Terminology

The rank of a generalized eigenvector is also called its _grade_ or its _order_.
This "rank" is unrelated to the [rank of a matrix](/dictionary/definitions/matrix-rank).
