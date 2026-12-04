---
title: Kernel of a Linear Map
term: kernel
applies_to: linear maps and matrices
synonyms: [null space, nullspace]
levels:
  undergraduate:
    text: |-
      Consider a [linear map](/dictionary/definitions/linear-map) $T : V \to W$ (or a matrix $A$).
      The _kernel_ of $T$ is the set of vectors that $T$ maps to the [zero vector](/dictionary/definitions/zero-vector) $\vect{0}$ of $W$:

      $$\nullspace{T} = \setdef{\vect{v} \in V \suchthat T \vect{v} = \vect{0}}.$$
    figure:
      widget: kernel-map
      aspect: 4 / 3
      params:
        matrix: [[1, -1], [-1, 1]]
        x: [1.5, 0]
      caption: |-
        The matrix $A = [1, -1; -1, 1]$, a vector $\vect{x}$, its image $A \vect{x}$, and the kernel $\nullspace{A}$.
      alt: "A plane with a dashed green line through the origin labeled N(A), a draggable blue vector x, and an orange vector Ax; when x is on the line, Ax is the zero vector."
properties:
  - |-
    The kernel of $T$ is a subspace of $V$, and its dimension is the [nullity](/dictionary/definitions/nullity-linear-map) of $T$.
  - |-
    $T$ is [injective](/dictionary/definitions/injective) if and only if $\nullspace{T} = \setdef{\vect{0}}$.
  - |-
    For an $m \times n$ matrix, $\dim(\nullspace{A}) + \rank{A} = n$ (the rank–nullity theorem).
---
