---
published: false
title: 'Projecting $\vect{x} = (1, 3)$ onto $\vect{v} = (4, 2)$ in $\reals^2$'
level: high-school
figure:
  widget: plane
  aspect: 4 / 3
  params:
    x: [-0.5, 4.5]
    y: [-0.5, 3.5]
    shapes:
      - { line: [[0, 0], [4, 2]], color: 6, dash: true }
      - { segment: [[1, 3], [2, 1]], color: 6, dash: true }
      - { vector: [4, 2], color: 1, label: "\\vect{v}" }
      - { vector: [1, 3], label: "\\vect{x}" }
      - { vector: [2, 1], color: 2, label: "\\operatorname{proj}_{\\vect{v}} \\vect{x}", label_side: "se" }
  caption: |-
    The vectors $\vect{x} = (1, 3)$ (blue) and $\vect{v} = (4, 2)$ (orange), the line through $\vect{v}$ (dashed), and the projection $\operatorname{proj}_{\vect{v}} \vect{x} = (2, 1)$ (green).
  alt: "The vector x = (1, 3) and the vector v = (4, 2) as arrows from the origin, with the line through v. The projection of x onto v is the vector (2, 1) on that line, and the segment from x to (2, 1) meets the line at a right angle."
values:
  orthogonal_projection: '$\operatorname{proj}_{\vect{v}} \vect{x} = (2, 1)$'
why:
  orthogonal_projection: |-
    The orthogonal projection of $\vect{x} = (1, 3)$ onto $\vect{v} = (4, 2)$ is $(2, 1)$, because $\ip{\vect{x}}{\vect{v}} = (1)(4) + (3)(2) = 10$ and $\norm{\vect{v}}^2 = 4^2 + 2^2 = 20$, so

    $$\operatorname{proj}_{\vect{v}} \vect{x} = \frac{10}{20} \, (4, 2) = (2, 1).$$

    The difference $\vect{x} - (2, 1) = (-1, 2)$ is orthogonal to $\vect{v}$, because $(-1)(4) + (2)(2) = 0$.
---
