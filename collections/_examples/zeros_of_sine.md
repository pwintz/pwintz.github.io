---
title: 'The zeros of the sine function'
level: high-school
figure:
  widget: function-plot
  aspect: 5 / 2
  params:
    x: [-7.5, 7.5]
    y: [-1.5, 1.5]
    curves:
      - { f: "sin(x)", label: '\sin', label_at: 2.3 }
    points:
      - { at: [-6.283185307179586, 0], color: 1, label: '-2\pi', label_side: nw, key: '\text{zeros of } \sin' }
      - { at: [-3.141592653589793, 0], color: 1, label: '-\pi', label_side: ne, key: '\text{zeros of } \sin(x)' }
      - { at: [0, 0], color: 1, label: '0', label_side: nw, key: '\text{zeros of } \sin' }
      - { at: [3.141592653589793, 0], color: 1, label: '\pi', label_side: ne, key: '\text{zeros of } \sin' }
      - { at: [6.283185307179586, 0], color: 1, label: '2\pi', label_side: nw, key: '\text{zeros of } \sin' }
  alt: "The graph of the sine function from about -7.5 to 7.5, which meets the x-axis at -2π, -π, 0, π, and 2π, the zeros of sine in view."
values:
  zero_of_function: 'Every integer multiple of $\pi$'
why:
  zero_of_function: >-
    The zeros of $\sin$ are the integer multiples of $\pi$, because $\sin(x) = 0$ exactly when $x = k\pi$ for an integer $k$.
---
