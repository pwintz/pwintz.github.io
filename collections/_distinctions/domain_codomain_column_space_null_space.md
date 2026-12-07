---
published: false
title: Domain vs. Codomain vs. Column Space vs. Null Space of a Matrix
kind: siblings
areas: [linear-algebra]
summary: >
  An $m \times n$ matrix $A$ defines the [linear map](/dictionary/definitions/linear-map) $x \mapsto A x$, and four subspaces describe the inputs and outputs of the map.
  The [domain](/dictionary/definitions/domain) is $\reals^n$, the space of inputs, whose dimension is the number of columns.
  The [codomain](/dictionary/definitions/codomain) (or target) is $\reals^m$, the space where outputs land, whose dimension is the number of rows.
  The [column space](/dictionary/definitions/column-space), which is the [range](/dictionary/definitions/range-image) of the map, is the set of outputs $A x$ that actually occur, a subspace of the codomain.
  The [null space](/dictionary/definitions/kernel), also called the kernel, is the set of inputs $x$ such that $A x = 0$, a subspace of the domain.
relation: |-
  null space ⊆ domain $= \reals^n$, and column space ⊆ codomain $= \reals^m$.
terms:
  - domain
  - codomain
  - column_space
  - kernel
figure:
  widget: plane
  aspect: 2 / 1
  params:
    x: [-2.2, 8.2]
    y: [-1.9, 1.9]
    grid: false
    shapes:
      - { curve: ["1.8 cos(t)", "1.6 sin(t)"], t: [0, "2 pi"], closed: true, color: 6, label: "Domain", label_at: [-0.3, 0.95], words: true }
      - { curve: ["-0.3 + 0.85 cos(t)", "-0.55 + 0.65 sin(t)"], t: [0, "2 pi"], closed: true, color: 4, label: "Null space", label_at: [-0.3, -0.25], words: true }
      - { curve: ["6 + 1.8 cos(t)", "1.6 sin(t)"], t: [0, "2 pi"], closed: true, color: 6, label: "Codomain", label_at: [5.9, 1.05], words: true }
      - { curve: ["6.2 + 1.2 cos(t)", "-0.35 + sin(t)"], t: [0, "2 pi"], closed: true, color: 0, label: "Column space", label_at: [6.2, -0.05], words: true }
      - { curve: ["1.75 + 3.35 t", "0.35 - 0.35 t + 0.5 sin(pi t)"], t: [0, 1], arrow: true, color: 0, label: "A" }
      - { vector: [[0.55, -0.8], [5.85, -0.8]], color: 4 }
      - { point: [-0.3, -0.8], color: 4, label: "\\vect{0}" }
      - { point: [6, -0.8], color: 0, label: "\\vect{0}" }
  caption: |-
    The linear map $\vect{x} \mapsto A \vect{x}$ of a matrix $A$, with its domain, codomain, null space, and column space.
  alt: "Two ovals, the domain and the codomain. Inside the domain, a smaller oval labeled Null space contains the zero vector, and an arrow goes from the null space to the zero vector of the codomain. Inside the codomain, a smaller oval labeled Column space contains that zero vector. A curved arrow labeled A goes from the domain to the column space."
examples:
  - example: begin_bmatrix_1_2_2_4_end_bmatrix
    why: >-
      For the square matrix with rows $(1, 2)$ and $(2, 4)$, the domain and codomain are both $\reals^2$, but the column space and the null space are different lines.
  - example: begin_bmatrix_1_0_2_0_1_3_end_bmatrix
    why: >-
      For the $2 \times 3$ matrix with rows $(1, 0, 2)$ and $(0, 1, 3)$, the null space is a line in the domain $\reals^3$, and the column space is the whole codomain $\reals^2$.
see_also:
  - domain_vs_range_vs_codomain_vs_image_vs_preimage
  - meanings_of_range
  - meanings_of_rank
---
## Notes

- The rank–nullity theorem relates the dimensions: $\dim(\colspace{A}) + \dim(\nullspace{A}) = n$, the dimension of the domain.
- The [column space](/dictionary/definitions/column-space) of $A$ is the range of the map $x \mapsto A x$, but some texts use "range" for the [codomain](/dictionary/definitions/codomain); see [meanings of range](/dictionary/distinctions/meanings-of-range).
