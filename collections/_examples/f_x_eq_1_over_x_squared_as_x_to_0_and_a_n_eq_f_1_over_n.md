---
published: false
title: 'The function $f(x) = 1/x^2$ as $x \to 0$, and the sequence $a_n = f(1/n) = n^2$'
level: high-school
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-1.1, 1.1]
    y: [0, 70]
    curves:
      - { f: "1/x^2", to: -0.05, color: 0, label: 'f(x) = 1/x^2', label_at: -0.5 }
      - { f: "1/x^2", from: 0.05, same: true }
    points:
      - { at: [1, 1], color: 1, key: 'a_n = f(1/n) = n^2' }
      - { at: [0.5, 4], color: 1, key: 'a_n = f(1/n) = n^2' }
      - { at: [0.3333, 9], color: 1, key: 'a_n = f(1/n) = n^2' }
      - { at: [0.25, 16], color: 1, key: 'a_n = f(1/n) = n^2' }
      - { at: [0.2, 25], color: 1, key: 'a_n = f(1/n) = n^2' }
      - { at: [0.1667, 36], color: 1, key: 'a_n = f(1/n) = n^2' }
      - { at: [0.1429, 49], color: 1, key: 'a_n = f(1/n) = n^2' }
      - { at: [0.125, 64], color: 1, key: 'a_n = f(1/n) = n^2' }
  alt: "The graph of f(x) = 1/x², which grows without bound near 0, and the points (1/n, n²) for n from 1 to 8, which climb the graph: neither the function nor the sequence has a finite limit."
values:
  limit_of_sequence: 'Does not exist ($n^2 \to \infty$)'
  limit_of_function: 'Does not exist ($1/x^2 \to \infty$)'
why:
  limit_of_sequence: >-
    The sequence $a_n = n^2$ has no limit, because its terms grow without bound.
  limit_of_function: >-
    The function $f(x) = 1/x^2$ has no limit as $x \to 0$, because its values grow without bound as $x$ approaches $0$.
---
