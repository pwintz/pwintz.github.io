---
published: false
title: 'The function $f(x) = x^2$ as $x \to 0$, and the sequence $a_n = f(1/n) = 1/n^2$'
level: high-school
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-1.1, 1.1]
    y: [-0.1, 1.1]
    curves:
      - { f: "x^2", color: 0, label: 'f(x) = x^2', label_at: -0.75 }
    points:
      - { at: [1, 1], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.5, 0.25], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.3333, 0.1111], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.25, 0.0625], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.2, 0.04], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.1667, 0.0278], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.1429, 0.0204], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.125, 0.0156], color: 1, key: 'a_n = f(1/n)' }
  alt: "The graph of f(x) = x² near 0 and the points (1/n, f(1/n)) for n from 1 to 8, which approach (0, 0) along the graph: both the function and the sequence have the limit 0."
values:
  limit_of_sequence: '$\lim_{n \to \infty} 1/n^2 = 0$'
  limit_of_function: '$\lim_{x \to 0} x^2 = 0$'
why:
  limit_of_sequence: >-
    The limit of the sequence $a_n = 1/n^2$ is $0$, because $1/n^2$ is as close to $0$ as we like for all large enough $n$.
  limit_of_function: >-
    The limit of $f(x) = x^2$ as $x \to 0$ is $0$, because $x^2$ is as close to $0$ as we like for all $x$ close enough to $0$, from either side.
---
