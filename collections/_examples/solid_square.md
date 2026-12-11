---
title: 'A solid square, drawn on a page'
level: elementary
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-1.8, 1.8]
    y: [-1.8, 1.8]
    grid: false
    shapes:
      - { polygon: [[-1, -1], [1, -1], [1, 1], [-1, 1]] }
  caption: |-
    A solid square.
  alt: "A square together with its inside, including its sides."
values:
  interior: 'The inside of the square, without its edges'
  boundary: 'Its four edges'
  exterior: 'Everything outside the square'
why:
  interior: >-
    The interior of a solid square is the inside of the square, without its edges, because every point inside the square has a small disk around the point within the square.
  boundary: >-
    The boundary of a solid square is its four edges, because every small disk around a point on an edge reaches both inside and outside the square.
  exterior: >-
    The exterior of a solid square, drawn on a page, is everything outside the square, because every point outside the square has a small disk around the point that misses the square.
---
